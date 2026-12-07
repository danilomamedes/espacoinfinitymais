# Textos finais · Espaço Infinity + Vida e Saúde

Textos em PT-BR para a landing page, seção por seção. Base: `_briefing/CONTEUDO.md`. Nada de depoimentos, números, preços, títulos ou promessas fora do briefing. Nomes e siglas dos programas ficam exatamente como no briefing.

**Convenções**

- `Texto` = o que aparece na tela. `Alt` = texto alternativo da imagem. `WhatsApp` = mensagem pronta do botão.
- Número do WhatsApp: `5562981209231`. Link base: `https://wa.me/5562981209231?text=<mensagem codificada>`.
- Os links abaixo já estão codificados (`encodeURIComponent`). No código, o ideal é guardar só a mensagem e codificar com `encodeURIComponent` em um único lugar (`lib/whatsapp`).
- Ano do rodapé: calculado em tempo de execução.

---

## 0. Mensagens do WhatsApp (todas em um só lugar)

| Origem                           | Mensagem                                                                                                         | Link                                                                                                                                                                                                  |
| -------------------------------- | ---------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Capa                             | Olá! Vi o site e quero agendar minha Sessão de Prosa de Sucesso gratuita.                                        | `https://wa.me/5562981209231?text=Ol%C3%A1!%20Vi%20o%20site%20e%20quero%20agendar%20minha%20Sess%C3%A3o%20de%20Prosa%20de%20Sucesso%20gratuita.`                                                      |
| Quem somos                       | Olá! Conheci o trabalho do Tiago e da Aline pelo site e quero agendar minha Sessão de Prosa de Sucesso gratuita. | `https://wa.me/5562981209231?text=Ol%C3%A1!%20Conheci%20o%20trabalho%20do%20Tiago%20e%20da%20Aline%20pelo%20site%20e%20quero%20agendar%20minha%20Sess%C3%A3o%20de%20Prosa%20de%20Sucesso%20gratuita.` |
| Momentos que transformam         | Olá! Vi as fotos dos encontros no site e quero agendar minha Sessão de Prosa de Sucesso gratuita.                | `https://wa.me/5562981209231?text=Ol%C3%A1!%20Vi%20as%20fotos%20dos%20encontros%20no%20site%20e%20quero%20agendar%20minha%20Sess%C3%A3o%20de%20Prosa%20de%20Sucesso%20gratuita.`                      |
| Programa Decolar                 | Olá! Vi o site e quero saber mais sobre o programa Decolar.                                                      | `https://wa.me/5562981209231?text=Ol%C3%A1!%20Vi%20o%20site%20e%20quero%20saber%20mais%20sobre%20o%20programa%20Decolar.`                                                                             |
| Programa PS                      | Olá! Vi o site e quero agendar minha Sessão de Prosa de Sucesso gratuita (programa PS).                          | `https://wa.me/5562981209231?text=Ol%C3%A1!%20Vi%20o%20site%20e%20quero%20agendar%20minha%20Sess%C3%A3o%20de%20Prosa%20de%20Sucesso%20gratuita%20(programa%20PS).`                                    |
| Programa MIS                     | Olá! Vi o site e quero saber mais sobre a MIS - Mentoria Inteligência Sistêmica.                                 | `https://wa.me/5562981209231?text=Ol%C3%A1!%20Vi%20o%20site%20e%20quero%20saber%20mais%20sobre%20a%20MIS%20-%20Mentoria%20Intelig%C3%AAncia%20Sist%C3%AAmica.`                                        |
| Programa TTIS                    | Olá! Vi o site e quero saber mais sobre o TTIS - Treinamento Terapêutico com Inteligência Sistêmica.             | `https://wa.me/5562981209231?text=Ol%C3%A1!%20Vi%20o%20site%20e%20quero%20saber%20mais%20sobre%20o%20TTIS%20-%20Treinamento%20Terap%C3%AAutico%20com%20Intelig%C3%AAncia%20Sist%C3%AAmica.`           |
| Programa PFIS                    | Olá! Vi o site e quero saber mais sobre o PFIS - Para que seu Filho Tenha Sucesso.                               | `https://wa.me/5562981209231?text=Ol%C3%A1!%20Vi%20o%20site%20e%20quero%20saber%20mais%20sobre%20o%20PFIS%20-%20Para%20que%20seu%20Filho%20Tenha%20Sucesso.`                                          |
| Programa PSR                     | Olá! Vi o site e quero saber mais sobre o PSR - Para o Sucesso de Sua Relação.                                   | `https://wa.me/5562981209231?text=Ol%C3%A1!%20Vi%20o%20site%20e%20quero%20saber%20mais%20sobre%20o%20PSR%20-%20Para%20o%20Sucesso%20de%20Sua%20Rela%C3%A7%C3%A3o.`                                    |
| Chamada final (Prosa de Sucesso) | Olá! Vi o site e quero agendar minha Sessão de Prosa de Sucesso gratuita.                                        | `https://wa.me/5562981209231?text=Ol%C3%A1!%20Vi%20o%20site%20e%20quero%20agendar%20minha%20Sess%C3%A3o%20de%20Prosa%20de%20Sucesso%20gratuita.`                                                      |
| Balão do WhatsApp                | Olá! Vi o site e gostaria de conversar com vocês.                                                                | `https://wa.me/5562981209231?text=Ol%C3%A1!%20Vi%20o%20site%20e%20gostaria%20de%20conversar%20com%20voc%C3%AAs.`                                                                                      |

Sugestão de medição (combinar com `docs/analytics.md`): cada botão leva um identificador de origem (`hero`, `about`, `moments`, `program_decolar`, ..., `final_cta`, `floating`) para o evento de clique, sem dados pessoais.

---

## 1. Menu (opcional, âncoras)

Se o Theo quiser um menu fixo com âncoras: **Quem somos** · **Momentos** · **Programas** · **Contato** + botão **Agendar sessão gratuita** (WhatsApp de origem "menu": _Olá! Vi o site e quero agendar minha Sessão de Prosa de Sucesso gratuita._, mesmo link da capa).

---

## 2. Capa (hero)

- **Selo (acima do título):** O Primeiro Passo para a Transformação
- **H1:** Transforme Sua Vida, Cuidando da Sua Alma!
- **Subtítulo:** Alcance uma vida plena e equilibrada, superando desafios emocionais, profissionais, financeiros e de relacionamentos.
- **Botão:** Agende sua Sessão de Prosa de Sucesso! → WhatsApp "Capa"
- **Microtexto abaixo do botão:** Dê o primeiro passo para a transformação que você merece.
- **Alt da foto:** Tiago e Aline Felipe, fundadores do Espaço Infinity + Vida e Saúde, lado a lado e sorrindo.

> Nota: confirmar o alt olhando a foto `tiago-e-aline-felipe.png` (não consegui conferir pessoas/roupas, então a descrição ficou neutra).

**Outras 2 opções de H1** (para decisão do Danilo; a atual do briefing é a recomendada por manter a identidade):

- B: Cuide da sua alma e viva com mais leveza.
- C: Uma conversa para dar o primeiro passo.

---

## 3. Quem somos

- **Selo:** Nossa Essência
- **H2:** Tiago e Aline Felipe: Transformando Vidas com Propósito
- **Parágrafo 1:** Somos os fundadores do **Espaço Infinity + Vida e Saúde**, com a missão de transformar pessoas, cuidando da alma delas.
- **Parágrafo 2:** Com uma combinação única de experiência, especializações e paixão, ajudamos nossos clientes a superar desafios e alcançar liberdade emocional, profissional e relacional.
- **Parágrafo 3:** Juntos, unimos nossas habilidades para impactar vidas de maneira única e transformadora.
- **Legenda sobre a foto, ponto 1 (Aline):** Psicopedagoga, renascedora, terapeuta de casais e especialista em TDAH.
- **Legenda sobre a foto, ponto 2 (Tiago):** Empresário, consultor, professor universitário, terapeuta sistêmico, constelador familiar e empresarial.
- **Botão:** Agende sua Sessão de Prosa de Sucesso! → WhatsApp "Quem somos"
- **Microtexto:** Dê o primeiro passo para a transformação que você merece.
- **Alt da foto:** Tiago e Aline Felipe, fundadores do Espaço Infinity + Vida e Saúde.

> Atribuição das legendas: o briefing lista as duas frases sem nomes. A primeira (psicopedagoga, terapeuta de casais) está no feminino, então é da Aline; a segunda (empresário, professor) é do Tiago. Aplicar na ordem acima e confirmar com o cliente.
> Só os títulos do briefing. Não acrescentar "psicólogo", "doutor" ou registro profissional.

---

## 4. Momentos que transformam

- **Selo:** Momentos que Transformam
- **H2:** Espalhando Inspiração e Crescimento
- **Parágrafo:** Veja imagens que capturam a essência do nosso trabalho, mostrando como nossos projetos e eventos têm impactado vidas positivamente.
- **Fecho (abaixo do carrossel):** Cada imagem conta uma história de superação e crescimento.
- **Botão:** Agende sua Sessão de Prosa de Sucesso! → WhatsApp "Momentos que transformam"

**Alt das 5 fotos do carrossel** (na ordem do briefing: 1, 2, 4, 5, 3)

| Arquivo                                 | Alt                                                                                                                                                     |
| --------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Infinity-Momentos-que-Transformam-1.jpg | Grupo reunido ao ar livre, à noite, no jardim do Espaço Infinity, com iluminação verde na parede. Pessoas em pé e agachadas posam sorrindo para a foto. |
| Infinity-Momentos-que-Transformam-2.jpg | Participantes sentados em cadeiras no pátio, à noite, durante uma atividade em grupo. Ao fundo, um homem fala ao microfone.                             |
| Infinity-Momentos-que-Transformam-4.jpg | Grupo numeroso posa para foto no jardim, à noite, com luz verde na parede. Duas pessoas à frente seguram o microfone e sorriem.                         |
| Infinity-Momentos-que-Transformam-5.jpg | Participantes de um encontro posam juntos no pátio, em duas fileiras, com plantas e iluminação verde ao fundo.                                          |
| Infinity-Momentos-que-Transformam-3.jpg | Grupo de participantes reunido no jardim, à noite, sorrindo para a foto. Uma criança aparece entre os adultos.                                          |

> O alt usa descrição visual sem nomes. A foto 3 tem uma criança: ver `pending-data.md` (autorização de imagem).

---

## 5. Os 6 programas

- **Selo:** Caminhos para o Sucesso
- **H2:** Escolha o Projeto Ideal para Sua Transformação
- **Parágrafo:** Cada programa é pensado para atender necessidades específicas e ajudá-lo a superar desafios em diversas áreas da vida.

Ordem do carrossel, nomes e siglas exatamente como no briefing. Ícones em `imagens/icones/` (decorativos: `alt=""`).

### 5.1 Decolar

- **Nome:** Decolar
- **Título:** Libere-se para decolar em todas as áreas da sua vida!
- **Texto:** Identifique e liberte-se das amarras emocionais que bloqueiam seu crescimento profissional, financeiro, familiar e nos relacionamentos. Descubra o verdadeiro caminho para a leveza e o sucesso.
- **Botão:** Saiba Mais → WhatsApp "Decolar"

### 5.2 PS - Prosa de Sucesso

- **Nome:** PS - Prosa de Sucesso
- **Título:** Resolva suas dificuldades com clareza e direção!
- **Texto:** Participe de um atendimento GRATUITO onde identificaremos a causa raiz de seus desafios. Experimente a orientação prática que pode transformar sua vida.
- **Botão:** Agende Sua Sessão → WhatsApp "PS"
- **Destaque sugerido:** etiqueta "Gratuito" neste cartão (o briefing já diz GRATUITO).

### 5.3 MIS - Mentoria Inteligência Sistêmica

- **Nome:** MIS - Mentoria Inteligência Sistêmica
- **Título:** Decisões mais inteligentes, onde quer que você esteja!
- **Texto:** Compreenda as dinâmicas ocultas que causam insucessos. Alcance clareza para tomar decisões que realmente transformam sua vida.
- **Botão:** Descubra Mais → WhatsApp "MIS"

### 5.4 TTIS - Treinamento Terapêutico com Inteligência Sistêmica

- **Nome:** TTIS - Treinamento Terapêutico com Inteligência Sistêmica
- **Título:** Aprenda a harmonizar relações humanas como um terapeuta!
- **Texto:** Domine a metodologia das Constelações Familiares e Empresariais de Bert Hellinger. Com teoria e prática, você estará pronto para transformar vidas, começando pela sua.
- **Botão:** Comece Agora → WhatsApp "TTIS"

### 5.5 PFIS - Para que seu Filho Tenha Sucesso

- **Nome:** PFIS - Para que seu Filho Tenha Sucesso
- **Título:** Ajude seus filhos a seguirem seus próprios destinos!
- **Texto:** Descubra o olhar correto que pais e mães precisam ter para permitir que seus filhos conquistem sucesso e liberdade.
- **Botão:** Saiba Mais → WhatsApp "PFIS"

### 5.6 PSR - Para o Sucesso de Sua Relação

- **Nome:** PSR - Para o Sucesso de Sua Relação
- **Título:** Transforme sua vida a dois em uma jornada de abundância!
- **Texto:** Identifique as dinâmicas emocionais que impactam suas relações e construa um relacionamento leve, feliz e próspero.
- **Botão:** Transforme sua Relação → WhatsApp "PSR"

> Os textos dos programas ficaram iguais ao briefing de propósito. Frases como "pronto para transformar vidas", "leve, feliz e próspero" e "causa raiz" são do cliente e soam como promessa. Não as reforcei. Se o Danilo preferir suavizar (ex.: "pode ajudar a construir"), a sugestão está no `pending-data.md`, item "Revisão de promessas".

---

## 6. Chamada da Prosa de Sucesso

- **Selo:** Não Perca
- **H2:** Agende Sua Sessão de Prosa de Sucesso Gratuitamente
- **Parágrafo:** Um atendimento gratuito para identificar a causa raiz dos seus desafios e começar a transformá-los de forma prática e eficaz.
- **Botão:** Agendar Sessão Gratuita → WhatsApp "Chamada final"
- **Frase de destaque:** "Uma conversa pode transformar tudo."
- Fundo: `Infinity-Momentos-que-Transformam-.jpg` com camada escura para garantir contraste do texto.
- Sem contador, sem "vagas limitadas", sem urgência (não existem no briefing).

---

## 7. Contato

- **Selo:** Conecte-se Conosco
- **H2:** Transformando Pessoas, Cuidando da Alma
- **Parágrafo:** Estamos prontos para ajudá-lo a dar o próximo passo em direção a uma vida leve e próspera.
- **Atendimento:** Atendemos Online e Presencialmente (consulte-nos).
- **E-mail:** contato@espacoinfinitymais.com.br (`mailto:`)
- **Endereço:** Avenida Madri, 1494 · Faiçalville · Goiânia - GO
- **WhatsApp:** (62) 98120-9231 → mesmo link da "Chamada final"
- **Botão Instagram:** @espacoinfinitymais → https://www.instagram.com/espacoinfinitymais/ (abrir em nova aba, `rel="noopener noreferrer"`)
- Sem formulário (a ação é o WhatsApp). Se o Danilo quiser mapa, ver `pending-data.md`.

---

## 8. Rodapé

- **Logo** + texto: Espaço Infinity + Vida e Saúde © {ano atual}. Transformando Pessoas, Cuidando da Alma.
- Links: Instagram, e-mail.
- Política de privacidade/cookies: ver `pending-data.md` (necessária se houver GA4/pixels).

---

## 9. Balão flutuante do WhatsApp

- **Nome no topo:** Infinity +
- **Subtítulo:** Vida e Saúde
- **Foto:** `Perfil-Whatsapp-.jpg` — alt: Logo do Espaço Infinity + Vida e Saúde (confirmar a imagem; ver abaixo)
- **Nome na mensagem:** Infinity+
- **Mensagem de boas-vindas:** Ei, como posso te ajudar hoje?
- **Botão:** Clique para iniciar o bate-papo → WhatsApp "Balão"
- **Rótulo acessível do botão fechado (`aria-label`):** Conversar pelo WhatsApp

---

## 10. Microtextos e acessibilidade

- `aria-label` dos botões de WhatsApp dos programas: "Falar no WhatsApp sobre o programa {sigla}".
- Links que abrem em nova aba: acrescentar "(abre em nova aba)" no rótulo acessível.
- Carrossel: botões "Foto anterior" / "Próxima foto"; botões de programas: "Programa anterior" / "Próximo programa".
- Sem formulário, não há mensagens de erro/sucesso. Se o WhatsApp não abrir, mostrar abaixo do botão o número em texto: "Prefere ligar ou salvar? WhatsApp (62) 98120-9231".
- Alt dos gráficos decorativos (`plus.svg`, `infinity.svg`, brilhos, fundos): vazio (`alt=""`).
- Alt do logo: Espaço Infinity + Vida e Saúde.
