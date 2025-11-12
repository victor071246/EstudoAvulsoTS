interface Pessoa{
  nome: string;
  idade: number;
  email?: string;
  cpf?: string;
}

const pessoa1: Pessoa = { nome: "Victor", idade: 22 };
const pessoa2: Pessoa = { nome: "Victor", idade: 30, email: "teste@teste.com" };
const pessoa3: Pessoa = { nome: "Victor", idade: 20, email: "teste30@teste.com", cpf: "47602671861" };


function apresentarPessoa(pessoa: Pessoa): string {
  if (pessoa.email && pessoa.cpf)
    return `Olá, meu nome é ${pessoa.nome}, tenho ${pessoa.idade} anos, meu email é ${pessoa.email} e meu CPF é ${pessoa.cpf}.`;

  if (pessoa.email)
    return `Olá, meu nome é ${pessoa.nome}, tenho ${pessoa.idade} anos e meu email é ${pessoa.email}.`;

  if (pessoa.cpf)
    return `Olá, meu nome é ${pessoa.nome}, tenho ${pessoa.idade} anos e meu CPF é ${pessoa.cpf}.`;

  return `Olá, meu nome é ${pessoa.nome}, tenho ${pessoa.idade} anos e não tenho email nem CPF cadastrados.`;
}

// Testes:
console.log(apresentarPessoa(pessoa1));
console.log(apresentarPessoa(pessoa2));
console.log(apresentarPessoa(pessoa3));
