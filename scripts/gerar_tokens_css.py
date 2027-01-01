#!/usr/bin/env python3
"""Gera <sistema>/tokens.css a partir de <sistema>/tokens.json.

Uso:
  python3 scripts/gerar_tokens_css.py            # gera os dois sistemas
  python3 scripts/gerar_tokens_css.py --conferir # só confere; falha se estiver desatualizado
"""
import json
import re
import sys
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
SISTEMAS = ("alvorada", "alvorada-apps")
# O primeiro tema é o padrão (:root).
ESQUEMA = {"noite": "dark", "dia": "light", "escuro": "dark", "claro": "light"}
# Regras dos estilos de texto que o formato de tokens.json não representa.
EXTRAS = {
    "Alvorada": {"label": "text-transform: uppercase;"},
    "Alvorada Apps": {
        "sobretitulo": "text-transform: uppercase;",
        "numero": "font-variant-numeric: tabular-nums;",
    },
}
FORA = ("name", "sample", "usage", "family")


def gerar(t):
    temas = [x["id"] for x in t["color"]["themes"]]
    familias = [v["tokens"] for v in t.values() if isinstance(v, dict) and "tokens" in v]
    # Cores e sombras variam por tema; o resto é fixo.
    por_tema = t["color"]["tokens"] + t.get("shadow", {}).get("tokens", [])
    fixos = [x for f in familias for x in f if x not in por_tema]

    def valor(x, tema):
        v = x["value"]
        if isinstance(v, dict):
            v = v.get(tema, v[temas[0]])
        alias = re.fullmatch(r"\{(.+)\}", v)
        return f"var(--{alias[1]})" if alias else v

    s = [f"/* {t['name']} — generated from tokens.json */", ""]
    for i, tema in enumerate(temas):
        s.append((":root, " if i == 0 else "") + f'[data-theme="{tema}"] {{')
        s.append(f"  color-scheme: {ESQUEMA[tema]};")
        s += [f"  --{x['name']}: {valor(x, tema)};" for x in por_tema] + ["}", ""]
    s.append(":root {")
    s += [f"  --{x['name']}: {valor(x, temas[0])};" for x in fixos]
    s += [f"  --font-{k}: {v};" for k, v in t["type"]["families"].items()] + ["}", ""]
    s.append("/* Estilos de texto */")
    for g in t["type"]["groups"]:
        for e in g["styles"]:
            d = [f"font-family: var(--font-{e.get('family', g['family'])});"]
            d += [f"{re.sub('[A-Z]', lambda m: '-' + m[0].lower(), k)}: {v};" for k, v in e.items() if k not in FORA]
            d += filter(None, [EXTRAS.get(t["name"], {}).get(e["name"])])
            s.append(f".{e['name']} {{ {' '.join(d)} }}")
    return "\n".join(s) + "\n"


def main():
    conferir = "--conferir" in sys.argv[1:]
    falhou = False
    for nome in SISTEMAS:
        css = gerar(json.loads((RAIZ / nome / "tokens.json").read_text("utf-8")))
        destino = RAIZ / nome / "tokens.css"
        if conferir:
            ok = destino.exists() and destino.read_text("utf-8") == css
            falhou |= not ok
            print(f"{nome}/tokens.css: {'em dia' if ok else 'DESATUALIZADO'}")
        else:
            destino.write_bytes(css.encode("utf-8"))
            print(f"{nome}/tokens.css gerado")
    sys.exit(falhou)


if __name__ == "__main__":
    main()
