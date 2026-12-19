# Offshore Flight Manager
Aplicativo pessoal de gestão de passagens e escalas offshore. PWA estática, em português, sem dependências externas, sem conta obrigatória e sem dados reais pré-carregados. A data-base de abertura é o mês atual, ou janeiro do próximo ano quando estiver em dezembro.

## Publicar gratuitamente no GitHub Pages
1. Crie um repositório no GitHub chamado `offshore-flight-manager`.
2. Extraia o ZIP. Envie **o conteúdo** da pasta (incluindo `index.html`, `app.js`, `core.js`, `style.css`, `sw.js`, `manifest.webmanifest`, `icons/` e `.nojekyll`) à raiz do repositório. Não envie backups nem bilhetes.
3. Acesse **Settings > Pages**. Em Source, selecione Deploy from a branch; escolha `main` e `/ (root)`; clique em Save.
4. Aguarde o endereço publicado, normalmente `https://SEU-USUARIO.github.io/offshore-flight-manager/`.
5. No iPhone, abra esse endereço pelo Safari, toque em Compartilhar > Adicionar à Tela de Início. Após a carga inicial online, reabra o app para permitir que o Service Worker controle as páginas.

O pacote não depende de build, npm, CDN, API ou servidor de banco de dados. O HTTPS do GitHub Pages é necessário para ativar a PWA. Para testar localmente, rode `python3 -m http.server 8000` a partir da pasta e abra http://localhost:8000. Abrir index.html por file:// não é equivalente a usar a PWA e pode bloquear funcionalidades.

## Primeiros passos
- Em **Mais > Escalas offshore**, escolha 14×14, 14×21 ou personalizada. Informe a data original do primeiro embarque, dias embarcados e de folga, antecedência da ida e intervalo da volta. O dia do desembarque inicia a folga; o ciclo seguinte permanece ancorado na escala original.
- Use **Alterações de ciclo** para prorrogar/antecipar um ciclo e **Exceções de período** para marcar intervalos extraordinários. As datas de deslocamento previstas são sugestões; revise conflitos de ciclos sobrepostos ou excepcionais.
- Em **Viagens > Importar**, cole sua lista ou selecione CSV, JSON, TXT ou XLSX. Baixe o modelo CSV de cabeçalhos. A prévia permite editar e excluir da seleção antes de salvar. Um registro sem data válida precisa ser corrigido. Status não fornecido permanece “Não informado”.
- Arquivos XLSX: primeira aba, primeira linha com cabeçalhos; valores simples, datas e horas serializadas são tratados. Fórmulas sem valores armazenados, arquivos XLS antigos, formatos complexos e abas extras devem ser convertidos em CSV. Texto livre usa interpretação por padrões, não IA; datas completas e pares de códigos de aeroportos são preferíveis.
- Viagens incluem data, origem, destino, horários locais, companhia, voo, localizador, status, valor, reembolso, dados de compra, anexos (PDF ou imagens de até 10 MB por arquivo), conexões e observações. Para calcular duração entre fusos, informe os nomes IANA, como America/Fortaleza e America/Sao_Paulo, e a data de chegada quando diferente. A duração é do trecho principal, não dos adicionais.
- Em **Feriados**, escolha o ano e categorias; adicione/importa datas estaduais e municipais. Edite ou exclua as datas padrão conforme necessário.
- **Mais > Financeiro** oferece totais anuais, mensais, por companhia/trecho/finalidade e reembolsos. Imprimir permite salvar em PDF pelo navegador. Valores desconhecidos são excluídos dos totais.
- **Mais > Alertas** exibe avisos calculados quando o app está aberto; os horários são estimados com base no fuso preenchido ou no dispositivo. A abertura de check-in é uma antecedência configurável, não uma confirmação da companhia.
- **Mais > Dados e segurança** permite exportar backup JSON completo (inclui anexos), restaurar backup, exportar CSV e calendário ICS. O calendário ICS usa eventos de dia inteiro, com horários locais na descrição, e pode ser importado manualmente no Google Calendar/Apple Calendar. Não há sincronização automática ou integração com companhias.
- Os registros são armazenados por origem de site e navegador em IndexedDB; não acompanham automaticamente a mudança de endereço, aparelho, perfil ou navegador. O modo offline usa Service Worker e cache dos arquivos. Navegação privada, limpeza de dados, baixa capacidade de armazenamento e políticas do iOS podem eliminar os registros. Faça backups regulares e privados. Dados locais não são criptografados pelo aplicativo e arquivos de backup não devem ser publicados.

## Feriados
A base fixa segue as leis federais 662/1949, 10.607/2002, 6.802/1980 e 14.759/2023. Datas móveis são calculadas a partir da Páscoa; Carnaval, Cinzas e Corpus Christi são classificados como pontos facultativos presumidos, e Sexta-feira da Paixão como religioso, conforme as regras aplicáveis (Lei 9.093/1995). Não representam automaticamente folga em trabalho offshore. Confirme as portarias anuais e feriados locais antes de utilizar no planejamento. O aplicativo é preparado para atualizações manuais por lista; não consulta um serviço ao vivo. Fontes:
- https://www.planalto.gov.br/ccivil_03/leis/l0662.htm
- https://www.planalto.gov.br/ccivil_03/leis/2002/l10607.htm
- https://www.planalto.gov.br/ccivil_03/leis/l6802.htm
- https://www.planalto.gov.br/ccivil_03/leis/l9093.htm
- https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2023/lei/l14759.htm
- https://www.gov.br/gestao/pt-br/

## Verificação
`node tests/core.test.cjs` verifica feriados, ciclos, ajustes, exceções, normalização de listas, duplicidade por chave, datas, valores, duração com fusos e formato ICS. `node --check app.js` verifica sintaxe. O teste de navegador executado nesta entrega confirmou abertura do painel e calendário, prévia de importação, rejeição de duplicidades, persistência após recarga e exclusão de um registro sintético. Não foi possível testar em iPhone/Safari real nem simular perda de conexão no ambiente de prévia. Verifique a instalação e o funcionamento offline no dispositivo após a publicação. Nenhum dado de teste é distribuído na aplicação.

## Estrutura
- index.html: interface base
- style.css: responsividade, tema claro/escuro
- core.js: lógica de datas, escalas, importação e calendário
- app.js: páginas, IndexedDB, formulários e exportação
- sw.js: armazenamento em cache e acesso offline
- manifest.webmanifest, icons/: instalação
- tests/: testes do núcleo

Para atualizar arquivos em produção, incremente a versão da cache em sw.js (ex.: v1.0.2), preservando o mesmo endereço e banco local.

O Service Worker usa escopo relativo exclusivo e abre apenas sua própria cache, identificada pelo caminho do aplicativo. O IndexedDB usa o nome exclusivo offshore-flight-manager. Nenhum arquivo é compartilhado com o app Santos.
