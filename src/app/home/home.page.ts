import { Component } from '@angular/core';
import { AuthenticateService } from '../services/auth.service';
import { CrudService } from '../services/crud.service';
import { Storage, getDownloadURL, ref, uploadBytesResumable } from '@angular/fire/storage';
import { MessageService } from '../services/message.service';
import { Router } from '@angular/router';
import { Livro } from  './livro.interface';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
})
export class HomePage {

  livros: Livro[] = [
    {
      isbn: '123',
      titulo: 'Nunca desista dos seus sonhos',
      sinopse: 'Livro de psicanálise',
      paginas: '200',
      data_lancamento: '01/01/2000',
      autor: [{ nome: 'Augusto Cury', email: 'augusto@hotmail.com' }],
      categoria: [{ nome: 'Científico' }, { nome: 'Auto-ajuda' }],
      editora: { nome: 'Erica', site: 'editoraerica.com' }
    },

    {
      isbn: '124',
      titulo: 'O Poder do Hábito',
      sinopse: 'Como hábitos moldam nossa vida',
      paginas: '320',
      data_lancamento: '10/02/2012',
      autor: [{ nome: 'Charles Duhigg', email: 'charles@email.com' }],
      categoria: [{ nome: 'Auto-ajuda' }],
      editora: { nome: 'Objetiva', site: 'objetiva.com.br' }
    },

    {
      isbn: '125',
      titulo: 'Pai Rico, Pai Pobre',
      sinopse: 'Educação financeira',
      paginas: '280',
      data_lancamento: '05/04/1997',
      autor: [{ nome: 'Robert Kiyosaki', email: 'robert@email.com' }],
      categoria: [{ nome: 'Finanças' }],
      editora: { nome: 'Alta Books', site: 'altabooks.com.br' }
    },

    {
      isbn: '126',
      titulo: 'Mindset',
      sinopse: 'A nova psicologia do sucesso',
      paginas: '310',
      data_lancamento: '12/03/2006',
      autor: [{ nome: 'Carol Dweck', email: 'carol@email.com' }],
      categoria: [{ nome: 'Psicologia' }],
      editora: { nome: 'Objetiva', site: 'objetiva.com.br' }
    },

    {
      isbn: '127',
      titulo: 'A Arte da Guerra',
      sinopse: 'Estratégia militar',
      paginas: '150',
      data_lancamento: '01/01/500',
      autor: [{ nome: 'Sun Tzu', email: 'suntzu@email.com' }],
      categoria: [{ nome: 'Estratégia' }],
      editora: { nome: 'Clássicos', site: 'classicos.com' }
    },

    {
      isbn: '128',
      titulo: 'O Alquimista',
      sinopse: 'Jornada espiritual',
      paginas: '208',
      data_lancamento: '01/01/1988',
      autor: [{ nome: 'Paulo Coelho', email: 'paulo@email.com' }],
      categoria: [{ nome: 'Ficção' }],
      editora: { nome: 'Rocco', site: 'rocco.com.br' }
    },

    {
      isbn: '129',
      titulo: '1984',
      sinopse: 'Distopia política',
      paginas: '328',
      data_lancamento: '08/06/1949',
      autor: [{ nome: 'George Orwell', email: 'orwell@email.com' }],
      categoria: [{ nome: 'Ficção' }],
      editora: { nome: 'Companhia das Letras', site: 'companhiadasletras.com.br' }
    },

    {
      isbn: '130',
      titulo: 'Dom Casmurro',
      sinopse: 'Clássico brasileiro',
      paginas: '256',
      data_lancamento: '01/01/1899',
      autor: [{ nome: 'Machado de Assis', email: 'machado@email.com' }],
      categoria: [{ nome: 'Romance' }],
      editora: { nome: 'Ática', site: 'atica.com.br' }
    },

    {
      isbn: '131',
      titulo: 'O Hobbit',
      sinopse: 'Fantasia épica',
      paginas: '310',
      data_lancamento: '21/09/1937',
      autor: [{ nome: 'J.R.R. Tolkien', email: 'tolkien@email.com' }],
      categoria: [{ nome: 'Fantasia' }],
      editora: { nome: 'HarperCollins', site: 'harpercollins.com' }
    },

    {
      isbn: '132',
      titulo: 'Harry Potter e a Pedra Filosofal',
      sinopse: 'Magia e aventura',
      paginas: '264',
      data_lancamento: '26/06/1997',
      autor: [{ nome: 'J.K. Rowling', email: 'jk@email.com' }],
      categoria: [{ nome: 'Fantasia' }],
      editora: { nome: 'Rocco', site: 'rocco.com.br' }
    },

    {
      isbn: '133',
      titulo: 'O Código Da Vinci',
      sinopse: 'Mistério religioso',
      paginas: '454',
      data_lancamento: '18/03/2003',
      autor: [{ nome: 'Dan Brown', email: 'dan@email.com' }],
      categoria: [{ nome: 'Suspense' }],
      editora: { nome: 'Arqueiro', site: 'editoraarqueiro.com.br' }
    },

    {
      isbn: '134',
      titulo: 'A Sutil Arte de Ligar o F*da-se',
      sinopse: 'Autoajuda direta',
      paginas: '224',
      data_lancamento: '13/09/2016',
      autor: [{ nome: 'Mark Manson', email: 'mark@email.com' }],
      categoria: [{ nome: 'Auto-ajuda' }],
      editora: { nome: 'Intrínseca', site: 'intrinseca.com.br' }
    },

    {
      isbn: '135',
      titulo: 'O Pequeno Príncipe',
      sinopse: 'Fábula filosófica',
      paginas: '96',
      data_lancamento: '06/04/1943',
      autor: [{ nome: 'Antoine de Saint-Exupéry', email: 'antoine@email.com' }],
      categoria: [{ nome: 'Ficção' }],
      editora: { nome: 'Agir', site: 'agir.com.br' }
    },

    {
      isbn: '136',
      titulo: 'Clean Code',
      sinopse: 'Boas práticas de programação',
      paginas: '464',
      data_lancamento: '01/08/2008',
      autor: [{ nome: 'Robert C. Martin', email: 'unclebob@email.com' }],
      categoria: [{ nome: 'Tecnologia' }],
      editora: { nome: 'Prentice Hall', site: 'prenticehall.com' }
    },

    {
      isbn: '137',
      titulo: 'Refactoring',
      sinopse: 'Melhoria de código',
      paginas: '448',
      data_lancamento: '08/07/1999',
      autor: [{ nome: 'Martin Fowler', email: 'fowler@email.com' }],
      categoria: [{ nome: 'Tecnologia' }],
      editora: { nome: 'Addison-Wesley', site: 'aw.com' }
    },

    {
      isbn: '138',
      titulo: 'Introdução ao Algoritmos',
      sinopse: 'Base de algoritmos',
      paginas: '1312',
      data_lancamento: '15/09/2009',
      autor: [{ nome: 'Thomas Cormen', email: 'cormen@email.com' }],
      categoria: [{ nome: 'Tecnologia' }],
      editora: { nome: 'MIT Press', site: 'mitpress.mit.edu' }
    },

    {
      isbn: '139',
      titulo: 'O Homem Mais Rico da Babilônia',
      sinopse: 'Finanças pessoais',
      paginas: '160',
      data_lancamento: '01/01/1926',
      autor: [{ nome: 'George Clason', email: 'clason@email.com' }],
      categoria: [{ nome: 'Finanças' }],
      editora: { nome: 'Harper', site: 'harper.com' }
    },

    {
      isbn: '140',
      titulo: 'Os Segredos da Mente Milionária',
      sinopse: 'Mentalidade financeira',
      paginas: '176',
      data_lancamento: '01/01/2005',
      autor: [{ nome: 'T. Harv Eker', email: 'eker@email.com' }],
      categoria: [{ nome: 'Auto-ajuda' }],
      editora: { nome: 'Sextante', site: 'sextante.com.br' }
    },

    {
      isbn: '141',
      titulo: 'Quem Pensa Enriquece',
      sinopse: 'Sucesso pessoal',
      paginas: '238',
      data_lancamento: '01/01/1937',
      autor: [{ nome: 'Napoleon Hill', email: 'hill@email.com' }],
      categoria: [{ nome: 'Auto-ajuda' }],
      editora: { nome: 'Fundamento', site: 'fundamento.com.br' }
    },

    {
      isbn: '142',
      titulo: 'Inteligência Emocional',
      sinopse: 'Controle das emoções',
      paginas: '336',
      data_lancamento: '01/01/1995',
      autor: [{ nome: 'Daniel Goleman', email: 'goleman@email.com' }],
      categoria: [{ nome: 'Psicologia' }],
      editora: { nome: 'Objetiva', site: 'objetiva.com.br' }
    }
  ];
}

