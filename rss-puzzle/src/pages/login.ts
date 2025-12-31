export function loginPage(): HTMLElement {
  const container = document.createElement('div');
  container.className = 'container-login';

  const title = document.createElement('h1');
  title.textContent = 'Login page';

  const form = document.createElement('form');
  form.className = 'form-login';

  const firstNameLabel = document.createElement('label');
  firstNameLabel.textContent = 'First name';

  const firstNameInput = document.createElement('input');
  firstNameInput.className = 'login-input';
  firstNameInput.type = 'text';
  firstNameInput.name = 'firstName';
  firstNameInput.required = true;
  firstNameInput.pattern = '[A-Za-z]+';

  const lastNameLabel = document.createElement('label');
  lastNameLabel.textContent = 'Last Name';

  const lastNameInput = document.createElement('input');
  lastNameInput.className = 'login-input';
  lastNameInput.type = 'text';
  lastNameInput.name = 'lastName';
  lastNameInput.required = true;
  lastNameInput.pattern = '[A-Za-z]+';

  const firstNameError = document.createElement('p');
  firstNameError.className = 'error';

  const lastNameError = document.createElement('p');
  lastNameError.className = 'error';

  const submitButton = document.createElement('button');
  submitButton.className = 'login-button';
  submitButton.type = 'submit';
  submitButton.textContent = 'Send';

  form.append(
    firstNameLabel,
    firstNameInput,
    firstNameError,
    lastNameLabel,
    lastNameInput,
    lastNameError,
    submitButton
  );
  container.append(title, form);

  const allowedNameChar = /^[A-Za-z-]+$/;

  function isValidName(value: string): boolean {
    return allowedNameChar.test(value);
  }

  function isFirstLetterUpperCase(value: string): boolean {
    return value[0] === value[0].toUpperCase();
  }

  function isMinLengthValue(value: string, min: number): boolean {
    return value.length >= min;
  }

  form.addEventListener('submit', (event) => {
    event.preventDefault();

    firstNameError.textContent = '';
    lastNameError.textContent = '';

    const firstName = firstNameInput.value.trim();
    const lastName = lastNameInput.value.trim();

    let isError = false;

    if (!isMinLengthValue(firstName, 3)) {
      firstNameError.textContent = 'Please, name should be contain 3 symbols';
      isError = true;
    }

    if (!isValidName(firstName)) {
      firstNameError.textContent = 'Please, your name should contain only A-z and -';
      isError = true;
    }

    if (!isFirstLetterUpperCase(firstName)) {
      firstNameError.textContent = 'Please, first letter must be uppercase';
      isError = true;
    }

    if (!isMinLengthValue(lastName, 4)) {
      lastNameError.textContent = 'Please, last name should be contain 4 symbols';
      isError = true;
    }

    if (!isValidName(lastName)) {
      lastNameError.textContent = 'Please, your name should contain only A-z and -';
      isError = true;
    }

    if (!isFirstLetterUpperCase(lastName)) {
      lastNameError.textContent = 'First letter should be uppercase';
      isError = true;
    }

    if (isError) return;

    console.log('Sucsess:', firstName, lastName);
  });
  return container;
}
