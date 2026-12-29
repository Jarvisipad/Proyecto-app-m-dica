"""Reproduce la matriz documental a partir de nueve PDF oficiales ya descargados.
No consulta Internet ni modifica el motor clínico. Requiere pdftotext (Poppler).
Uso: python scripts/reproducir-registros-noviembre-2026.py DIR_PDF DIR_RESULTADO
Los PDF se nombran con el ID del documento (146422.pdf, etc.)."""
import argparse, hashlib, json, re, subprocess
from pathlib import Path

ROOT=Path(__file__).resolve().parents[1]
MANIFEST=ROOT/'docs/revision-clinica/registros-vademecum-noviembre-2026-manifiesto.json'
ROW=re.compile(r'^\s*(\d+)\s{2,}(\d{4,8})\s{2,}(.*)$')
REGISTER=re.compile(r'RSM-Exp[-\s]*\d+(?:-\d+)?(?:-R\d+)?|(?:INVIMA\s*)?(?:\d{4}\s*)?M[A-Z]{0,3}\s*-\s*\d+(?:\s*-\s*R\d+)?',re.I)
STATUS={'vigente':r'\bVigente\b','temporal':r'Temp\. no comerc(?:ializado)?\s*-\s*(?:Vigente|En Trámite Renov)','negado':r'\bNegado\b','vencido':r'\bVencido\b','cancelado':r'\bCancelado\b','renovacion':r'En tramite renov','suspendido':r'\bSuspendido\b'}
MODALITY=re.compile(r'^(FABRICAR|IMPORTAR|SEMIELABORAR|ENVASAR|VENDER|EXPORTAR)',re.I)

def build(manifest,pdf_directory):
    ids=sorted({i for x in manifest['archivos_origen'] for i in x['ids']})
    index={i:{'oct':[],'nov':[]} for i in ids}
    for source in manifest['fuentes']:
        cut,state,no=(source[k] for k in ('corte','estado','documento'))
        path=pdf_directory/f'{no}.pdf'
        if hashlib.sha256(path.read_bytes()).hexdigest()!=source['sha256']:
            raise ValueError(f'PDF de otra versión: {no}')
        text=subprocess.check_output(['pdftotext','-layout',str(path),'-'],text=True,encoding='utf-8')
        pages=text.split('\f')
        if sum(bool(p.strip()) for p in pages)!=source['paginas']:
            raise ValueError(f'Páginas diferentes: {no}')
        matched=[]
        for page,raw in enumerate(pages,1):
            for line in raw.splitlines():
                m=ROW.match(line)
                if not m: continue
                seq,e,rest=m.groups()
                if e not in index: continue
                states=list(re.finditer(STATUS[state],rest,re.I))
                if not states: raise ValueError(f'Fila con expediente previsto pero estado no interpretado: {no}/{page}/{seq}/{e}')
                status=states[-1]
                regs=list(REGISTER.finditer(rest[:status.start()]))
                register=re.sub(r'\s+|INVIMA','',regs[-1].group().upper()) if regs else None
                columns=re.split(r'\s{2,}',rest[status.end():].strip())
                holder=columns[-1] if len(columns)>=2 and not MODALITY.match(columns[-1]) else None
                literal=state if state!='temporal' or 'Vigente' in status.group() else 'temporal_en_renovacion'
                index[e][cut].append([no,page,int(seq),literal,register,holder])
                matched.append(e)
        if (len(matched),len(set(matched)))!=(source['filas_coincidentes'],source['expedientes_coincidentes']):
            raise ValueError(f'Cobertura diferente: {no}')
    return [[e,index[e]['oct'],index[e]['nov']] for e in ids]

def main():
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument('pdf_directory',type=Path)
    p.add_argument('output_directory',type=Path)
    args=p.parse_args()
    m=json.loads(MANIFEST.read_text(encoding='utf-8'))
    rows=build(m,args.pdf_directory)
    args.output_directory.mkdir(parents=True,exist_ok=True)
    for j in range(0,len(rows),300):
        path=args.output_directory/f'registros-vademecum-noviembre-2026-{j//300+1}.jsonl'
        path.write_text('\n'.join(json.dumps(x,ensure_ascii=False,separators=(',',':')) for x in rows[j:j+300])+'\n',encoding='utf-8')
    print(f'Reproducidos {len(rows)} expedientes; no validación clínica.')

if __name__=='__main__': main()
