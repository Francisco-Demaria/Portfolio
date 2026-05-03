const words = ['Desenvolvedor Full-Stack', 'Criador de Jogos', 'Estudante de IA', 'Analista de Dados'];
let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;
const typedTextElement = document.getElementById('typed-text');

function type() {
  const currentWord = words[wordIndex];
  
  if (isDeleting) {
    typedTextElement.textContent = currentWord.substring(0, charIndex - 1);
    charIndex--;
  } else {
    typedTextElement.textContent = currentWord.substring(0, charIndex + 1);
    charIndex++;
  }

  let typingSpeed = isDeleting ? 50 : 100;

  if (!isDeleting && charIndex === currentWord.length) {
    typingSpeed = 1000; // Tempo parado na palavra inteira
    isDeleting = true;
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    wordIndex = (wordIndex + 1) % words.length;
    typingSpeed = 500; // Tempo parado antes de começar a nova palavra
  }

  setTimeout(type, typingSpeed);
}

// Inicia o efeito
setTimeout(type, 500);