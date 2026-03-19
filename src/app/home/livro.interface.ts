export interface Autor{ //tabela em bd , precisa estar igual ao br modelos
    nome: string;
    email: string;
}

export interface Editora{ 
    nome: string;
    site: string;
}

 export interface Categoria{
    nome: string;
}

 export interface Livro{
    isbn: string;
    titulo: string;
    sinopse: string;
    paginas: string;
    data_lancamento: string;
    autor: Autor[]; //[] varias
    categoria: Categoria[];
    editora: Editora;
}
