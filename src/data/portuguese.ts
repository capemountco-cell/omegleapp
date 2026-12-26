// Brazilian Portuguese landing page, the counterpart of the English video call page.
import type { Faq, Step } from "@/lib/seo";

export const PT_PAGE = {
  path: "/pt/omegle-video-chamada",
  label: "Omegle em português",
  title: "Omegle Vídeo Chamada Grátis, Sem Cadastro",
  description:
    "Faça uma vídeo chamada no Omegle grátis e ao vivo. Converse com estranhos direto no navegador, sem baixar nada e sem cadastro. Só para maiores de 18.",
  h1: "Omegle: vídeo chamada grátis com estranhos",
  intro:
    "O Omegle está de volta em omegle.health. Você entra em uma vídeo chamada ao vivo com uma pessoa nova, um a um, direto no navegador do celular ou do computador.",
  steps: [
    {
      title: "Toque em Start Chatting",
      text: "Não precisa baixar nada nem criar conta. Os botões do aplicativo ainda estão em inglês, mas são poucos.",
    },
    {
      title: "Permita a câmera e o microfone",
      text: "O navegador pede a permissão. Depois você escolhe se quer aparecer, ficar com a imagem borrada ou usar só a voz.",
    },
    {
      title: "Escolha com quem falar",
      text: "Em Match with você define o gênero e em Country, o país. Para encontrar alguém mais rápido, deixe em Everyone e All Countries.",
    },
    {
      title: "Confirme que tem 18 anos ou mais e comece",
      text: "Marque a caixa de idade e toque em Start Searching. Na chamada, Next passa para a próxima pessoa, Report denuncia e End encerra.",
    },
  ] satisfies Step[],
  tips: [
    "Comece com um “oi, você fala português?”. Com All Countries, a outra pessoa pode ser de qualquer lugar.",
    "Não informe nome completo, endereço, telefone nem redes sociais.",
    "Prefira o Wi-Fi, porque vídeo gasta bastante internet.",
  ],
  faqs: [
    {
      q: "A vídeo chamada no Omegle é grátis?",
      a: "Sim. As chamadas são grátis, sem assinatura e sem limite de tempo. As moedas são opcionais e servem apenas para recursos extras.",
    },
    {
      q: "Dá para falar só com brasileiros?",
      a: "Em parte. Se você escolher Brazil em Country, só vai encontrar quem também escolheu Brazil. A opção não confirma onde a pessoa está e pode deixar a busca mais lenta.",
    },
    {
      q: "Preciso mostrar o rosto?",
      a: "Não. O Privacy Mode borra a imagem inteira e o Camera Off deixa só a voz. Você pode mudar durante a chamada.",
    },
    {
      q: "O Omegle original voltou?",
      a: "O site original fechou em novembro de 2023. O Omegle em omegle.health é um aplicativo novo, feito do zero por uma nova equipe.",
    },
  ] satisfies Faq[],
};

export const VIDEO_CALL_ALTERNATES = [
  { lang: "en", path: "/video-chat/free-online-video-call" },
  { lang: "pt-BR", path: PT_PAGE.path },
  { lang: "x-default", path: "/video-chat/free-online-video-call" },
];
