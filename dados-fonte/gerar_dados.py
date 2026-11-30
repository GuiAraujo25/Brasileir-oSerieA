"""Gera dados-jogadores.js a partir dos arquivos dados/<clube>-<elenco>.jsonl.

uso (dentro da pasta do site): python3 dados-fonte/gerar_dados.py dados-fonte dados-jogadores.js
"""
import json
import re
import sys
import unicodedata
from pathlib import Path

CLUBES = ["botafogo", "flamengo", "fluminense", "vasco"]
ELENCOS = ["masculino", "feminino"]

# Endereços aceitos para as fotos de cada clube (o site oficial de cada um).
IMAGENS = {
    "fluminense": "https://s3.amazonaws.com/assets-fluminense/player_pictures/",
    "flamengo": "https://storage.googleapis.com/crf-strapi-media-prd/",
    "botafogo": "https://static.botafogo.com.br/upload/jogador/",
    "vasco": "https://cdn.fanbase.com.br/fancontent/297/squads/",
}

PAISES = {
    "ARG": "Argentina", "COL": "Colômbia", "URU": "Uruguai", "VEN": "Venezuela",
    "MEX": "México", "PER": "Peru", "ESP": "Espanha", "EUA": "EUA",
    "ING": "Inglaterra", "POR": "Portugal", "COR": "Coreia do Sul",
    "ANG": "Angola", "HOL": "Holanda", "PAN": "Panamá", "ALE": "Alemanha",
    "RUS": "Rússia", "KSA": "Arábia Saudita", "EAU": "Emirados Árabes",
    "DIN": "Dinamarca", "BEL": "Bélgica", "ITA": "Itália", "ESC": "Escócia",
    "MAR": "Marrocos",
}


def setor(posicao):
    p = (posicao or "").lower()
    if p.startswith("golei"):
        return "goleiros"
    if p.startswith(("lateral", "zague", "defens")):
        return "defensores"
    if p.startswith(("volante", "meia", "meio")):
        return "meio-campo"
    if p.startswith("atacante"):
        return "atacantes"
    raise SystemExit(f"posição desconhecida: {posicao}")


def limpa(valor):
    if isinstance(valor, str):
        valor = re.sub(r"\s+", " ", valor).strip()
        return valor or None
    return valor


def com_pais(valor):
    m = re.match(r"^(.*?)\s*\(([A-Z]{3})\)$", valor) or re.match(r"^(.*?)\s*[-–]\s*([A-Z]{3})$", valor)
    if m and m.group(2) in PAISES:
        return f"{m.group(1).strip()} ({PAISES[m.group(2)]})"
    return valor


def naturalidade(valor):
    valor = limpa(valor)
    if not valor:
        return None
    m = re.match(r"^(.*?)\s*[-–]\s*([A-Z]{2})$", valor)
    if m:
        valor = f"{m.group(1).strip()} ({m.group(2)})"
    return com_pais(valor)


def clube_anterior(valor):
    valor = limpa(valor)
    if not valor:
        return None
    if valor.upper() == "BASE DO FLUMINENSE":
        return "Base do Fluminense"
    if valor == "São Paulo-SP":
        return "São Paulo"
    return com_pais(valor)


def slug(texto):
    t = unicodedata.normalize("NFD", texto).encode("ascii", "ignore").decode()
    return re.sub(r"[^a-z0-9]+", "-", t.lower()).strip("-")


def carrega(pasta, clube, elenco):
    caminho = pasta / f"{clube}-{elenco}.jsonl"
    atletas = []
    for linha in caminho.read_text(encoding="utf-8").splitlines():
        if not linha.strip():
            continue
        d = json.loads(linha)
        nasc = limpa(d.get("nascimento"))
        if nasc is not None and not re.match(r"^\d{2}/\d{2}/\d{4}$", nasc):
            raise SystemExit(f"nascimento inválido: {clube} {d['nome']}")
        img = limpa(d.get("imagem"))
        if img and not img.startswith(IMAGENS[clube]):
            raise SystemExit(f"imagem fora do site do clube: {clube} {d['nome']}")
        posicao = limpa(d["posicao"])
        atletas.append({
            "id": f"{clube}-{elenco[0]}-{slug(d['nome'])}",
            "clube": clube,
            "elenco": elenco,
            "numero": d.get("numero"),
            "nome": limpa(d["nome"]),
            "nome_completo": limpa(d.get("nome_completo")),
            "posicao": posicao,
            "setor": setor(posicao),
            "nascimento": nasc,
            "idade": d.get("idade"),
            "naturalidade": naturalidade(d.get("naturalidade")),
            "ultimo_clube": clube_anterior(d.get("ultimo_clube")),
            "n_jogos": d.get("jogos"),
            "gols": d.get("gols"),
            "imagem": img,
            "pagina": limpa(d.get("pagina")),
        })
    return atletas


def main():
    pasta, saida = Path(sys.argv[1]), sys.argv[2]
    atletas = []
    for clube in CLUBES:
        for elenco in ELENCOS:
            atletas += carrega(pasta, clube, elenco)

    ids = [a["id"] for a in atletas]
    repetidos = {i for i in ids if ids.count(i) > 1}
    if repetidos:
        raise SystemExit(f"ids repetidos: {repetidos}")

    ordem = ["id", "clube", "elenco", "numero", "nome", "nome_completo", "posicao", "setor",
             "nascimento", "idade", "naturalidade", "ultimo_clube", "n_jogos", "gols",
             "imagem", "pagina"]
    linhas = [
        "// Atletas dos clubes do site (masculino e feminino). Arquivo gerado a",
        "// partir dos dados copiados do site oficial de cada clube; veja no",
        "// README-DADOS.md de onde veio cada campo e quando foi conferido.",
        "// Quando o clube não informa um dado, o campo fica null e a página de",
        "// detalhes não mostra aquela linha.",
        "",
        "const ATLETAS = [",
    ]
    grupo = None
    for a in atletas:
        if (a["clube"], a["elenco"]) != grupo:
            grupo = (a["clube"], a["elenco"])
            linhas.append(f"  // ===== {a['clube'].upper()} {a['elenco'].upper()} =====")
        linhas.append("  { " + ", ".join(f"{k}: {json.dumps(a[k], ensure_ascii=False)}" for k in ordem) + " },")
    linhas += ["];", ""]
    Path(saida).write_text("\n".join(linhas), encoding="utf-8")

    for clube in CLUBES:
        for elenco in ELENCOS:
            n = sum(1 for a in atletas if a["clube"] == clube and a["elenco"] == elenco)
            print(f"{clube:11} {elenco:10} {n}")
    print(f"total {len(atletas)} -> {saida}")


if __name__ == "__main__":
    main()
