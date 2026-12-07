# Pendências · Espaço Infinity + Vida e Saúde

O que falta para fechar a página. Nenhum dado abaixo foi inventado: onde falta, a página fica sem a informação.

## Para o cliente (Tiago e Aline) responder ou enviar

| #   | Item                                                                                                                                                                       | Por quê                                                                                                                                     | Onde entra                                     |
| --- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------- |
| 1   | **Depoimentos reais** (nome, texto e autorização por escrito)                                                                                                              | Prova social. Hoje não há nenhum no briefing, então a página não tem a seção.                                                               | Nova seção entre "Programas" e "Chamada final" |
| 2   | **Autorização de uso de imagem** das pessoas nas 5 fotos do carrossel (uma tem uma criança)                                                                                | LGPD e direito de imagem; o menor precisa de autorização do responsável.                                                                    | Carrossel "Momentos que transformam"           |
| 3   | **Fotos novas** (atendimento, espaço físico, Tiago e Aline em atividade), de preferência em alta resolução                                                                 | As fotos atuais são do mesmo evento noturno. A foto de Tiago e Aline do briefing é PNG.                                                     | Capa, quem somos, carrossel                    |
| 4   | **CEP** do endereço (Av. Madri, 1494, Faiçalville)                                                                                                                         | Schema.org e mapa.                                                                                                                          | `seo.md` (`postalCode`) e contato              |
| 5   | **Horário de atendimento**                                                                                                                                                 | Informação básica de contato e Schema.org.                                                                                                  | Contato e JSON-LD                              |
| 6   | **Como funciona o atendimento presencial** ("consulte-nos"): em que dias e como agenda                                                                                     | Reduz dúvida antes do clique no WhatsApp.                                                                                                   | Contato                                        |
| 7   | **Duração, formato e como é a Sessão de Prosa de Sucesso**                                                                                                                 | A pessoa quer saber o que esperar antes de agendar. Não escrevi nada porque não consta no briefing.                                         | Chamada final / FAQ                            |
| 8   | **Valores, duração e formato dos programas** (se quiserem mostrar)                                                                                                         | Hoje a página não traz preços nem prazos.                                                                                                   | Cartões dos programas                          |
| 9   | **Quem escreve cada título** (confirmar que a primeira frase é da Aline e a segunda é do Tiago)                                                                            | O briefing não nomeia.                                                                                                                      | Quem somos                                     |
| 10  | **Registros/credenciais** que podem ser exibidos (ex.: formação, conselho), se quiserem                                                                                    | Só os títulos do briefing foram usados.                                                                                                     | Quem somos                                     |
| 11  | **Revisão de promessas**: frases do site antigo como "pronto para transformar vidas", "relacionamento leve, feliz e próspero" e "causa raiz" soam como resultado garantido | Risco com CDC/CONAR e com conselhos profissionais. Manti os textos do cliente; sugiro suavizar para "pode ajudar a..." se o Danilo aprovar. | Programas e chamada final                      |
| 12  | **Imagem do balão** `Perfil-Whatsapp-.jpg`: confirmar que é o logo ou uma foto autorizada                                                                                  | Aparece como rosto/identidade do atendimento.                                                                                               | Balão do WhatsApp                              |
| 13  | **Confirmar que o WhatsApp +55 62 98120-9231 é o número oficial** e quem responde                                                                                          | A mensagem pronta depende disso.                                                                                                            | Todos os botões                                |

## Para o Danilo / DMR Digital

| #   | Item                                                                                         | Observação                                                                                        |
| --- | -------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| 14  | **Criar a propriedade do GA4** e informar o ID de medição (`G-XXXXXXX`)                      | Vai em `VITE_GA_MEASUREMENT_ID`. Maya não acessa contas do cliente.                               |
| 15  | **Decidir GTM ou gtag direto**                                                               | Para uma página só com cliques no WhatsApp, gtag direto basta.                                    |
| 16  | **Verificar o domínio no Google Search Console**                                             | Só depois da publicação.                                                                          |
| 17  | **Google Meu Negócio** (Perfil da Empresa): conferir se já existe; se não, criar e verificar | Importante para busca local em Goiânia. Usar o mesmo nome, endereço e telefone da página.         |
| 18  | **Política de privacidade e aviso de cookies (LGPD)**                                        | Necessário antes de ligar o GA4 ou pixels: banner com Consent Mode v2, sem enviar dados pessoais. |
| 19  | **Decidir onde e quando publicar** e o que fazer com as URLs do WordPress                    | Nada de deploy ou DNS sem autorização. Ver `seo.md` (migração).                                   |
| 20  | **Pixel/anúncios (Meta ou Google Ads)**                                                      | Só se houver campanha. Sem isso, apenas o GA4.                                                    |
| 21  | **Mapa do Google** na seção de contato (opcional)                                            | Exige consentimento de cookies; alternativa: link "Ver no mapa".                                  |
| 22  | **Domínio final** (para canonical, Open Graph e sitemap)                                     | Hoje todos os links apontam para `https://espacoinfinitymais.com.br/`.                            |

## Para o Theo

- Imagem Open Graph 1200×630 (`public/og-image.jpg`), ver `seo.md`.
- Mensagens do WhatsApp: guardar só o texto e codificar com `encodeURIComponent` em um único helper.
- Ano do rodapé dinâmico.
- JSON-LD no `index.html` e arquivos `robots.txt`/`sitemap.xml`/`llms.txt` só quando for publicar.
