# App 11.8: Sociedade (gado a meia). O dono cria a sociedade com as porcentagens digitadas por ele, cola a lista da folha,
# liga cada animal ao cadastro (ou deixa sem ligação), vê o Inventário e a ficha, dá saída (vendido) e encerra. Funcionário não vê a tela.
import os, json, urllib.request
os.environ.setdefault('PLAYWRIGHT_BROWSERS_PATH', '/opt/pw-browsers')
from playwright.sync_api import sync_playwright, expect
BASE = os.environ.get('BASE', 'http://localhost:8765')
PIN = '1537'  # senha de teste do simulador local (a mesma dos outros testes de navegador)
SAIDA = os.path.join(os.path.dirname(__file__), 'saida'); os.makedirs(SAIDA, exist_ok=True)
ok = 0; falhas = []
def srv(c, m='GET', corpo=None):
    dados = json.dumps(corpo).encode() if corpo is not None else (b'' if m == 'POST' else None)
    with urllib.request.urlopen(urllib.request.Request(BASE + c, method=m, data=dados)) as r:
        t = r.read().decode(); return json.loads(t) if t.startswith('{') else t
def estado(): return srv('/__estado')
def teste(nome):
    def deco(fn):
        global ok
        try: fn(); ok += 1; print('  ok', nome)
        except Exception as ex: falhas.append((nome, ex)); print('  FALHOU', nome, '->', repr(ex)[:800])
    return deco
def esperar(cond, pg, ms=15000):
    import time; fim = time.time() + ms / 1000
    while time.time() < fim:
        try:
            if cond(): return True
        except Exception: pass
        pg.wait_for_timeout(250)
    raise AssertionError('condição não aconteceu a tempo')
def evs(tipo): return [e for e in estado()['eventos'] if e['tipo'] == tipo]
def mat(i): return next(x for x in estado()['matrizes'] if x['id'] == i)

srv('/__reset', 'POST')
e0 = estado()
for b in ('5038', '5022', '5001', '5018'):
    assert not any(str(m['brinco']) == b for m in e0['matrizes']), f'o exemplo já tem {b}'
# novilha 5038 (passou no curral em 24/10), novilha 5001 (passou em 30/10), cria 5022 do histórico "a confirmar" (não passou) e 5018 que não existe
srv('/exec', 'POST', {'action': 'upsertMatrizes', 'matrizes': [
    {'id': 'reb-5038', 'brinco': 5038, 'categoria': 'Novilha', 'raca': 'Nelore', 'lote': 'NOVILHAS', 'dataNascimento': '2025-03-28', 'partosAnteriores': 0, 'status': 'Vazia', 'createdAt': '2026-08-13T14:35:16.579Z', 'destino': '', 'dataBaixa': '', 'motivoBaixa': ''},
    {'id': 'reb-5001', 'brinco': 5001, 'categoria': 'Novilha', 'raca': 'Nelore', 'lote': 'NOVILHAS', 'dataNascimento': '2025-01-07', 'partosAnteriores': 0, 'status': 'Vazia', 'createdAt': '2026-08-13T14:35:16.579Z', 'destino': '', 'dataBaixa': '', 'motivoBaixa': ''}]})
srv('/exec', 'POST', {'action': 'appendEventos', 'itens': [
    {'tipo': 'nascimento', 'evento': {'id': 'hist-5038-20250328', 'tipo': 'nascimento', 'data': '2025-03-28', 'matrizId': '', 'resultadoParto': 'Vivo', 'sexo': 'Fêmea', 'brincoBezerro': '5038', 'observacoes': 'Histórico (planilha REBANHO 2026) · situação: MATRIZ · raça Nelore'}},
    {'tipo': 'nascimento', 'evento': {'id': 'hist-5001-20250107', 'tipo': 'nascimento', 'data': '2025-01-07', 'matrizId': '', 'resultadoParto': 'Vivo', 'sexo': 'Fêmea', 'brincoBezerro': '5001', 'observacoes': 'Histórico (planilha REBANHO 2026) · situação: MATRIZ · raça Nelore'}},
    {'tipo': 'nascimento', 'evento': {'id': 'hist-5022-20250127', 'tipo': 'nascimento', 'data': '2025-01-27', 'matrizId': '', 'resultadoParto': 'Vivo', 'sexo': 'Fêmea', 'brincoBezerro': '5022', 'observacoes': 'Histórico (planilha REBANHO 2026) · situação: A CONFIRMAR · raça Nelore'}},
    {'tipo': 'manejo', 'evento': {'id': 'm-soc-1', 'tipo': 'manejo', 'data': '2026-10-24', 'etapa': 'Geral', 'descricao': 'Pour-on', 'lote': 'NOVILHAS', 'presentes': 'reb-5038', 'ausentes': '', 'aplicacoes': '[]', 'foraDoLote': '[]'}},
    {'tipo': 'manejo', 'evento': {'id': 'm-soc-2', 'tipo': 'manejo', 'data': '2026-10-30', 'etapa': 'Geral', 'descricao': 'Vermífugo', 'lote': 'NOVILHAS', 'presentes': 'reb-5001', 'ausentes': '', 'aplicacoes': '[]', 'foraDoLote': '[]'}}]})

with sync_playwright() as p:
    b = p.chromium.launch()
    ctx = b.new_context(viewport={'width': 390, 'height': 844}, locale='pt-BR', timezone_id='America/Sao_Paulo', accept_downloads=True)
    pg = ctx.new_page(); erros = []; pg.on('pageerror', lambda e: erros.append(str(e)))
    pg.goto(BASE + '/'); pg.wait_for_selector('.foot-note'); pg.wait_for_timeout(3000)
    nav = pg.get_by_role('navigation', name='Telas (celular)')
    def abrir_ficha(brinco):
        pg.locator('[data-testid=buscar-animal] >> visible=true').click(); pg.get_by_label('Brinco do animal').fill(brinco); pg.keyboard.press('Enter')

    @teste('Funcionário (sem senha) não vê a Sociedade no menu')
    def _():
        assert nav.get_by_role('button', name='Sociedade').count() == 0

    @teste('Dono entra com a senha de teste e a Sociedade aparece no menu, vazia')
    def _():
        pg.get_by_role('button', name='Entrar como proprietário').first.click()
        for ch in PIN: pg.locator('#pin').press(ch)
        pg.get_by_role('button', name='Entrar', exact=True).click(); pg.locator('text=DONO >> visible=true').wait_for()
        nav.get_by_role('button', name='Sociedade').click()
        pg.get_by_test_id('sociedade').wait_for(); pg.get_by_test_id('soc-vazio').wait_for()

    @teste('Nova sociedade: porcentagem em branco não deixa criar; digitando a da fazenda a do sócio se completa; soma errada é recusada')
    def _():
        pg.get_by_test_id('soc-nova').click()
        pg.get_by_test_id('soc-socio').fill('Edvan'); pg.get_by_test_id('soc-data').fill('2026-03-08')
        assert pg.get_by_test_id('soc-perc').input_value() == '' and pg.get_by_test_id('soc-perc-faz').input_value() == '', 'campos abertos, sem valor pronto'
        pg.get_by_test_id('soc-salvar').click()
        expect(pg.get_by_role('alert')).to_contain_text('Digite a % do sócio')
        pg.get_by_test_id('soc-perc-faz').fill('30')
        assert pg.get_by_test_id('soc-perc').input_value() == '70'
        pg.get_by_test_id('soc-perc').fill('65')
        assert pg.get_by_test_id('soc-perc-faz').input_value() == '35'
        pg.get_by_test_id('soc-perc-faz').fill('40')  # 35 -> 40: o do sócio se refaz para 60, soma continua 100
        assert pg.get_by_test_id('soc-perc').input_value() == '60'
        pg.get_by_test_id('soc-perc').fill('70'); pg.get_by_test_id('soc-perc-faz').fill('25')  # digitou o da fazenda: sócio vira 75
        assert pg.get_by_test_id('soc-perc').input_value() == '75'
        pg.screenshot(path=os.path.join(SAIDA, 'sociedade_nova.png'))

    @teste('Cria com 70% Edvan e 30% fazenda, início 08/03/26 e sem data final (gravado na planilha)')
    def _():
        pg.get_by_test_id('soc-perc').fill('70')
        assert pg.get_by_test_id('soc-perc-faz').input_value() == '30'
        pg.get_by_test_id('soc-salvar').click()
        pg.get_by_test_id('soc-cabecalho').wait_for()
        expect(pg.get_by_test_id('soc-divisao')).to_have_text('70% Edvan / 30% fazenda')
        expect(pg.get_by_test_id('soc-inicio')).to_have_text('08/03/26')
        expect(pg.get_by_test_id('soc-cabecalho')).to_contain_text('sem data final')
        esperar(lambda: len(evs('sociedade')) == 1, pg)
        s = evs('sociedade')[0]
        assert s['socio'] == 'Edvan' and s['percSocio'] == 70 and s['data'] == '2026-03-08' and s['dataFim'] == '' and s['status'] == 'Em andamento', s

    @teste('Incluir animais: cola a lista da folha; liga o que é seguro e deixa sem ligação o que passou no curral ou não existe')
    def _():
        pg.get_by_test_id('soc-add').click()
        pg.get_by_test_id('soc-lista').fill('5038 - 180\n5022 - 162\n50-01 - 191\n5018 - 155 - P')
        pg.get_by_test_id('soc-conferir').click()
        pg.get_by_test_id('soc-previa').wait_for()
        sel = lambda b: pg.get_by_test_id(f'soc-linha-{b}').locator('select')
        assert sel('5022').evaluate('e => e.selectedOptions[0].textContent').find('a confirmar') >= 0 or sel('5022').input_value() == '0', 'a cria que não passou liga sozinha'
        assert sel('5022').input_value() == '0'
        assert sel('5001').input_value() == '-1', 'passou no curral: não liga sozinha'
        expect(pg.get_by_test_id('soc-linha-5001')).to_contain_text('passou no curral')
        assert sel('5018').input_value() == '-1'
        expect(pg.get_by_test_id('soc-linha-5018')).to_contain_text('não existe')
        # a 5038 passou em 24/10: a novilha do cadastro tem de ser ligada pelo dono
        assert sel('5038').input_value() == '-1'
        sel('5038').select_option(index=1)  # primeira opção depois de "Sem ligação"
        pg.screenshot(path=os.path.join(SAIDA, 'sociedade_previa.png'))
        pg.get_by_test_id('soc-incluir').click()
        esperar(lambda: len(evs('sociedadeitem')) == 4, pg)
        its = {i['brinco']: i for i in evs('sociedadeitem')}
        assert its['5038']['matrizId'] == 'reb-5038' and its['5022']['criaId'] == 'hist-5022-20250127', its
        assert its['5001']['matrizId'] == '' and its['5001']['criaId'] == '' and its['5018']['pesoSaida'] == 155 and its['5018']['observacoes'] == 'P', its
        assert all(i['situacao'] == 'Com o sócio' and i['data'] == '2026-03-08' for i in its.values())
        expect(pg.get_by_test_id('soc-qtd')).to_have_text('4'); expect(pg.get_by_test_id('soc-com')).to_have_text('4')
        expect(pg.get_by_test_id('soc-peso-saida')).to_contain_text('688')
        expect(pg.get_by_test_id('soc-rend')).to_have_text('—')

    @teste('Inventário: quem está com o sócio sai da conta e aparece o quadro "Em sociedade"; ficha mostra a sociedade')
    def _():
        nav.get_by_role('button', name='Inventário').click()
        pg.get_by_test_id('inventario').wait_for()
        expect(pg.get_by_test_id('inv-em-sociedade')).to_have_text('2')
        expect(pg.get_by_test_id('kpi-sociedade')).to_contain_text('Em sociedade')
        abrir_ficha('5038')
        pg.get_by_test_id('ficha-sociedade').wait_for()
        expect(pg.get_by_test_id('ficha-sociedade')).to_contain_text('Em sociedade com Edvan desde 08/03/26')
        pg.get_by_role('button', name='Fechar').click()
        nav.get_by_role('button', name='Sociedade').click(); pg.get_by_test_id('sociedade').wait_for()

    @teste('Dar saída (vendido): peso final, R$/kg e comprador; rendimento = final menos saída; 70% Edvan e 30% fazenda; baixa no cadastro')
    def _():
        pg.get_by_test_id('soc-saida').click()
        pg.get_by_test_id('saida-data').fill('2026-12-20'); pg.get_by_test_id('saida-comprador').fill('Leandro'); pg.get_by_test_id('saida-vkg').fill('9,5')
        pg.get_by_test_id('saida-lista').fill('5038 - 260\n5022 - 230\n5018 - 210')
        pg.screenshot(path=os.path.join(SAIDA, 'sociedade_saida.png'))
        pg.get_by_test_id('saida-gravar').click()
        esperar(lambda: sum(1 for i in evs('sociedadeitem') if i['situacao'] == 'Vendido') == 3, pg)
        esperar(lambda: mat('reb-5038')['status'] == 'Vendida' and 'situação definida pelo dono: VENDIDO' in next(x for x in estado()['eventos'] if x['id'] == 'hist-5022-20250127')['observacoes'], pg)  # a fila manda uma gravação por vez
        e = estado()
        assert mat('reb-5038')['status'] == 'Vendida' and mat('reb-5038')['dataBaixa'] == '2026-12-20' and mat('reb-5038')['motivoBaixa'] == 'Venda', mat('reb-5038')
        n22 = next(x for x in e['eventos'] if x['id'] == 'hist-5022-20250127')
        assert 'situação definida pelo dono: VENDIDO' in n22['observacoes'], n22['observacoes']
        its = {i['brinco']: i for i in evs('sociedadeitem')}
        assert its['5038']['pesoFinal'] == 260 and its['5038']['comprador'] == 'Leandro' and its['5038']['valorKg'] == 9.5 and its['5038']['dataFim'] == '2026-12-20', its['5038']
        assert its['5001']['situacao'] == 'Com o sócio'
        expect(pg.get_by_test_id('soc-com')).to_have_text('1')
        expect(pg.get_by_test_id('soc-rend')).to_contain_text('203')
        expect(pg.get_by_test_id('soc-parte-socio')).to_contain_text('142,1')
        expect(pg.get_by_test_id('soc-parte-fazenda')).to_contain_text('60,9')
        expect(pg.get_by_test_id('soc-vendido')).to_contain_text('6.650')
        pg.screenshot(path=os.path.join(SAIDA, 'sociedade_tela.png'), full_page=True)

    @teste('PDF da sociedade baixa')
    def _():
        with pg.expect_download() as d: pg.get_by_test_id('soc-pdf').click()
        assert d.value.suggested_filename.startswith('sociedade-edvan-') and d.value.suggested_filename.endswith('.pdf'), d.value.suggested_filename

    @teste('Corrigir peso de saída de um animal pela linha da tabela')
    def _():
        pg.get_by_test_id('soc-item-5001').click()
        pg.get_by_test_id('item-peso-saida').fill('190,5'); pg.get_by_test_id('item-salvar').click()
        esperar(lambda: next(i for i in evs('sociedadeitem') if i['brinco'] == '5001')['pesoSaida'] == 190.5, pg)

    @teste('Editar a sociedade: porcentagens mudam (60% Edvan / 40% fazenda) e os números se refazem')
    def _():
        pg.get_by_test_id('soc-editar').click()
        pg.get_by_test_id('soc-perc').fill('60')
        assert pg.get_by_test_id('soc-perc-faz').input_value() == '40'
        pg.get_by_test_id('soc-salvar').click()
        expect(pg.get_by_test_id('soc-divisao')).to_have_text('60% Edvan / 40% fazenda')
        esperar(lambda: evs('sociedade')[0]['percSocio'] == 60, pg)
        expect(pg.get_by_test_id('soc-parte-socio')).to_contain_text('121,8')  # 203 x 60%

    @teste('Encerrar avisa que ainda há animal com o sócio e grava a data final')
    def _():
        pg.get_by_test_id('soc-encerrar').click()
        expect(pg.get_by_role('alert')).to_contain_text('Ainda há 1 animal')
        pg.get_by_test_id('encerrar-data').fill('2026-12-31'); pg.get_by_test_id('encerrar-gravar').click()
        esperar(lambda: evs('sociedade')[0]['status'] == 'Encerrada' and evs('sociedade')[0]['dataFim'] == '2026-12-31', pg)
        assert pg.get_by_test_id('soc-encerrar').count() == 0

    @teste('Sem erros de JavaScript na página')
    def _():
        assert not erros, erros

    b.close()

print(f'\n{ok} ok, {len(falhas)} falharam')
if falhas: raise SystemExit(1)
