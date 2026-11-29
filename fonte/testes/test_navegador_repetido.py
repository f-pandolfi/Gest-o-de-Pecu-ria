# App 11.6: número de brinco repetido (vaca e novilha/cria) no Manejo > Geral.
# Busca pelo brinco mostra o alerta e a ficha de cada animal; marcar na lista pergunta "é a vaca ou a novilha/cria?";
# o manejo é gravado no animal escolhido.
import os, json, urllib.request
os.environ.setdefault('PLAYWRIGHT_BROWSERS_PATH', '/opt/pw-browsers')
from playwright.sync_api import sync_playwright, expect
BASE = os.environ.get('BASE', 'http://localhost:8765')
SAIDA = os.path.join(os.path.dirname(__file__), 'saida'); os.makedirs(SAIDA, exist_ok=True)
ok = 0; falhas = []
def srv(c, m='GET', corpo=None):
    dados = json.dumps(corpo).encode() if corpo is not None else (b'' if m == 'POST' else None)
    with urllib.request.urlopen(urllib.request.Request(BASE + c, method=m, data=dados)) as r:
        t = r.read().decode(); return json.loads(t) if t.startswith('{') else t
def estado(): return srv('/__estado')
def gerais(e): return [x for x in e['eventos'] if x['tipo'] == 'manejo' and x.get('etapa') == 'Geral']
def teste(nome):
    def deco(fn):
        global ok
        try: fn(); ok += 1; print('  ok', nome)
        except Exception as ex: falhas.append((nome, ex)); print('  FALHOU', nome, '->', repr(ex)[:600])
    return deco

srv('/__reset', 'POST')
e0 = estado()
assert not any(str(m['brinco']) == '4064' for m in e0['matrizes']), 'o exemplo já tem 4064'
# vaca 4064 no lote Solteiras + cria do histórico 4064 "a confirmar" (outro animal, nascida em 2024)
srv('/exec', 'POST', {'action': 'upsertMatrizes', 'matrizes': [
    {'id': 'reb-4064', 'brinco': 4064, 'categoria': 'Vaca', 'raca': 'Nelore', 'lote': 'Solteiras', 'dataNascimento': '', 'partosAnteriores': 0, 'status': 'Vazia', 'createdAt': '2026-08-13T14:35:16.579Z', 'destino': '', 'dataBaixa': '', 'motivoBaixa': ''}]})
srv('/exec', 'POST', {'action': 'appendEventos', 'itens': [
    {'tipo': 'nascimento', 'evento': {'id': 'hist-4064-20241022', 'tipo': 'nascimento', 'data': '2024-10-22', 'matrizId': '', 'resultadoParto': 'Vivo', 'sexo': 'Fêmea', 'brincoBezerro': '4064',
     'observacoes': 'Histórico (planilha REBANHO 2026) · situação: A CONFIRMAR · raça Nelore · mãe 22195 (fora do cadastro) · mesmo número da vaca 4064 do cadastro (outro animal)'}}]})

with sync_playwright() as p:
    b = p.chromium.launch()
    ctx = b.new_context(viewport={'width': 390, 'height': 844}, locale='pt-BR', timezone_id='America/Sao_Paulo')
    pg = ctx.new_page(); erros = []; pg.on('pageerror', lambda e: erros.append(str(e)))
    ir = lambda n: pg.get_by_role('navigation', name='Telas (celular)').get_by_role('button', name=n).click()
    pg.goto(BASE + '/'); pg.wait_for_selector('.foot-note'); pg.wait_for_timeout(3000)

    def abrir_form():
        ir('Manejo'); pg.get_by_role('tab', name='Geral').first.click()
        pg.get_by_role('button', name='Novo manejo').click()
        pg.locator('#mg-lote').select_option('Solteiras')
        pg.get_by_role('button', name='Vermífugo').click()

    @teste('Lista do lote mostra a etiqueta "nº repetido" na vaca 4064')
    def _():
        abrir_form()
        expect(pg.get_by_test_id('repetido-4064')).to_be_visible()
        # um número sem repetição não tem a etiqueta
        outras = [m for m in e0['matrizes'] if m['lote'] == 'Solteiras']
        if outras: assert pg.get_by_test_id(f"repetido-{outras[0]['brinco']}").count() == 0

    @teste('Digitar 4064: alerta na tela e duas fichas, VACA e NOVILHA/CRIA, cada uma com o seu botão')
    def _():
        pg.get_by_label('Brinco para conferir').fill('4064')
        al = pg.get_by_test_id('alerta-duplicado-busca'); al.wait_for()
        assert 'o número 4064 é de 2 animais' in al.inner_text(), al.inner_text()
        expect(pg.get_by_test_id('ficha-m:reb-4064')).to_contain_text('VACA')
        expect(pg.get_by_test_id('ficha-c:hist-4064-20241022')).to_contain_text('NOVILHA/CRIA')
        expect(pg.get_by_test_id('ficha-c:hist-4064-20241022')).to_contain_text('nasceu em 22/10/24')
        expect(pg.get_by_role('button', name='Marcar a vaca 4064')).to_be_visible()
        expect(pg.get_by_role('button', name='Incluir a novilha/cria 4064')).to_be_visible()
        al.scroll_into_view_if_needed(); pg.screenshot(path=os.path.join(SAIDA, 'repetido_busca.png'))
        pg.get_by_label('Brinco para conferir').press('Enter')
        expect(pg.get_by_test_id('msg-marcar')).to_contain_text('Atenção: o número 4064 é de mais de um animal')
        pg.get_by_label('Brinco para conferir').fill('')

    @teste('Marcar o 4064 na lista pergunta qual animal é; escolhendo a novilha/cria a vaca NÃO fica marcada')
    def _():
        pg.get_by_role('button', name='Marcar 4064').click()
        dlg = pg.get_by_test_id('escolha-duplicado'); dlg.wait_for()
        t = dlg.inner_text()
        assert 'O número 4064 é de 2 animais' in t and 'VACA 4064' in t and 'NOVILHA/CRIA 4064' in t, t
        dlg.scroll_into_view_if_needed(); pg.screenshot(path=os.path.join(SAIDA, 'repetido_pergunta.png'))
        pg.get_by_test_id('escolher-c:hist-4064-20241022').click()
        expect(pg.get_by_test_id('escolha-duplicado')).to_have_count(0)
        expect(pg.get_by_role('button', name='Marcar 4064')).to_be_visible()  # a vaca continua desmarcada
        expect(pg.get_by_test_id('fora-4064')).to_be_visible()

    @teste('Gravar: o manejo fica na novilha/cria (c:), não na vaca reb-4064')
    def _():
        pg.get_by_role('button', name='Gravar manejo').click()
        pg.get_by_text('Manejo gravado').first.wait_for()
        pg.wait_for_timeout(1500)
        g = gerais(estado())
        assert len(g) == 1, g
        pres = g[0]['presentes'].split(',')
        assert 'c:hist-4064-20241022' in pres and 'reb-4064' not in pres, pres
        assert 'reb-4064' in g[0]['ausentes'].split(','), g[0]['ausentes']

    @teste('Segundo manejo: escolhendo a VACA na pergunta, ela é marcada e a novilha/cria fica de fora')
    def _():
        abrir_form()
        pg.get_by_role('button', name='Marcar 4064').click()
        pg.get_by_test_id('escolha-duplicado').wait_for()
        pg.get_by_test_id('escolher-m:reb-4064').click()
        expect(pg.get_by_role('button', name='Desmarcar 4064')).to_be_visible()
        expect(pg.get_by_test_id('fora-4064')).to_have_count(0)
        pg.get_by_role('button', name='Gravar manejo').click()
        pg.get_by_text('Manejo gravado').first.wait_for()
        pg.wait_for_timeout(1500)
        g = gerais(estado())
        assert len(g) == 2
        novo = [x for x in g if 'reb-4064' in x['presentes'].split(',')]
        assert len(novo) == 1 and 'c:hist-4064-20241022' not in novo[0]['presentes'], [x['presentes'] for x in g]

    @teste('Cancelar a pergunta não marca nada')
    def _():
        abrir_form()
        pg.get_by_role('button', name='Marcar 4064').click()
        pg.get_by_test_id('escolha-duplicado').wait_for()
        pg.get_by_test_id('escolha-cancelar').click()
        expect(pg.get_by_test_id('escolha-duplicado')).to_have_count(0)
        expect(pg.get_by_role('button', name='Marcar 4064')).to_be_visible()

    @teste('Sem erros de JavaScript na tela')
    def _(): assert not erros, erros
    b.close()

print(f'\n{ok} ok, {len(falhas)} falhas')
if falhas: raise SystemExit(1)
