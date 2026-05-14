// const userName = prompt('ismingizni kiriting');


// const nameElement = document.createElement('div')

// nameElement.textContent = userName;

// nameElement.style.fontSize = '50px';
// nameElement.style.color = 'yellow';
// nameElement.style.textAlign ='center';
// nameElement.style.position ='absolute';
// nameElement.style.top ='50%';
// nameElement.style.left ='50%';

// document.body.appendChild(nameElement)

 



                         ///Uy ishi

const sureName = prompt('Familangizni kiriting:');
const  name = prompt('Ismingizni kiriting:');
const region = prompt('Yashash rayinoningizni kiriting:');
const number = prompt('Id raqamingizni kiriting:');



const card = document.createElement('div');

card.style.width = '250px';
card.style.padding = '200px';
card.style.backgroundColor = '#1e293b';
card.style.borderRadius = '10px';
card.style.boxShadow = '0 0 25px rgba(0,0,0,0.7)';
card.style.position = 'absolute';
card.style.top = '50%';
card.style.left = '50%';
card.style.transform = 'translate(-50%, -50%)';







const nameElement = document.createElement('div')

nameElement.innerHTML = `
  Familiya: ${sureName} <br>
  Ism: ${name} <br>
  Rayon: ${region} <br>
  ID: ${number}
`;

nameElement.style.fontSize = '50px';
nameElement.style.color = '#f8fafc';
nameElement.style.textAlign ='center';
nameElement.style.position ='absolute';
nameElement.style.top ='20%';
nameElement.style.left ='5%';
nameElement.style.right= '5%';
nameElement.style.bottom ='20%';
nameElement.style.lineHeight = '60px'
nameElement.style.textShadow = '0 0 10px #38bdf8';

// document.body.appendChild(nameElement)


// nameElement ni card ichiga solamiz
card.appendChild(nameElement);

// card ni body ga chiqaramiz
document.body.appendChild(card);