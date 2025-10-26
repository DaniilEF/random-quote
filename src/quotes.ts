export interface Quote {
  text: string;
  author: string;
  category: 'programming'|'motivational'|'funny';
}

export const quotes: Quote[] = [
  {
    text:
        'Any fool can write code that a computer can understand. Good programmers write code that humans can understand.',
    author: 'Martin Fowler',
    category: 'programming'
  },
  {
    text: 'First, solve the problem. Then, write the code.',
    author: 'John Johnson',
    category: 'programming'
  },
  {
    text: 'Experience is the name everyone gives to their mistakes.',
    author: 'Oscar Wilde',
    category: 'programming'
  },
  {
    text:
        'The only way to learn a new programming language is by writing programs in it.',
    author: 'Dennis Ritchie',
    category: 'programming'
  },
  {
    text:
        'Sometimes it pays to stay in bed on Monday, rather than spending the rest of the week debugging Monday\'s code.',
    author: 'Dan Salomon',
    category: 'funny'
  },
  {
    text: 'Programming is not about typing, it\'s about thinking.',
    author: 'Rich Hickey',
    category: 'programming'
  },
  {
    text: 'Make it work, make it right, make it fast.',
    author: 'Kent Beck',
    category: 'programming'
  },
  {
    text: 'Code is like humor. When you have to explain it, it\'s bad.',
    author: 'Cory House',
    category: 'programming'
  },
  {
    text: 'Stay hungry, stay foolish.',
    author: 'Steve Jobs',
    category: 'motivational'
  },
  {
    text: 'The only way to do great work is to love what you do.',
    author: 'Steve Jobs',
    category: 'motivational'
  },
  {
    text: 'It\'s not a bug - it\'s an undocumented feature.',
    author: 'Anonymous',
    category: 'funny'
  },
  {
    text:
        'There are two ways to write error-free programs; only the third one works.',
    author: 'Alan Perlis',
    category: 'funny'
  }
];