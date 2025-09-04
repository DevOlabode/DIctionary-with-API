console.log('API PRACTISE');

const word = document.querySelector('#word');
const error = document.querySelector('#error');
const form = document.querySelector('form');
const result = document.querySelector('#result');
const button = document.querySelector('.btn-success');

form.addEventListener('submit', (e) => {
  e.preventDefault();
  if (word.value === '') {
    error.textContent = 'Please Enter a Word to define before searching';
    setTimeout(() => {
      error.textContent = '';
    }, 3000);
    return;
  }

  // Clear previous results and error
  result.innerHTML = '';
  error.textContent = '';

  // Set loading state
  button.disabled = true;
  button.textContent = 'Searching...';

  axios.get(`https://api.dictionaryapi.dev/api/v2/entries/en/${word.value}`)
    .then(response => {
      console.log('Data:', response.data);

      // Extract the first meaning and definition
      const meanings = response.data[0].meanings;
      meanings.forEach(meaning => {
        const partOfSpeech = meaning.partOfSpeech;
        const definitions = meaning.definitions;

        const posElem = document.createElement('h4');
        posElem.textContent = partOfSpeech;
        posElem.style.textTransform = 'capitalize';
        result.appendChild(posElem);

        definitions.forEach(def => {
          const defElem = document.createElement('p');
          defElem.textContent = def.definition;
          defElem.style.marginBottom = '10px';
          result.appendChild(defElem);
        });
      });
    })
    .catch(err => {
      console.error('Error:', err);
      result.innerHTML = '<p style="color:#dc3545; font-weight:600;">Word not found. Please try another.</p>';
    })
    .finally(() => {
      // Reset button state
      button.disabled = false;
      button.textContent = 'Search';
      word.value  =''
    });


});
