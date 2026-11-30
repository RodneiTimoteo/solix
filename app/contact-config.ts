const email='solix@solixpress.com.br';
const subject='Solicitação de orçamento — Site Solix';
const body='Olá! Gostaria de conversar sobre um projeto de pré-impressão.';

export const contact={
  email,
  subject,
  body,
  emailHref:`mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`,
  socials:[
    {id:'instagram',name:'Instagram',url:'https://www.instagram.com/solixpress/'},
    {id:'linkedin',name:'LinkedIn',url:'https://www.linkedin.com/in/solix-soluções-em-pré-impressão-8414ab43b'}
  ]
} as const;
