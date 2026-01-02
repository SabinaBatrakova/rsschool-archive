export function loginPage(root: HTMLElement, navigate: (path: string) => void): HTMLElement {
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

  const lastNameLabel = document.createElement('label');
  lastNameLabel.textContent = 'Last Name';

  const lastNameInput = document.createElement('input');
  lastNameInput.className = 'login-input';
  lastNameInput.type = 'text';
  lastNameInput.name = 'lastName';
  lastNameInput.required = true;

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
    submitButton,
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

    const firstNameErrors: string[] = [];
    const lastNameErrors: string[] = [];

    if (!isMinLengthValue(firstName, 3)) {
      firstNameErrors.push('Please, your first name must contain at least 3 characters');
    }

    if (!isValidName(firstName)) {
      firstNameErrors.push('Please, your name may contain only letters and hyphens');
    }

    if (!isFirstLetterUpperCase(firstName)) {
      firstNameErrors.push('Please, the first letter must be uppercase');
    }

    if (!isMinLengthValue(lastName, 4)) {
      lastNameErrors.push('Please, your last name must contain at least 4 characters');
    }

    if (!isValidName(lastName)) {
      lastNameErrors.push('Please, your name may contain only letters and hyphens');
    }

    if (!isFirstLetterUpperCase(lastName)) {
      lastNameErrors.push('Please, the first letter must be uppercase');
    }

    firstNameError.innerHTML = firstNameErrors.join('<br>');
    lastNameError.innerHTML = lastNameErrors.join('<br>');

    if (firstNameErrors.length || lastNameErrors.length) return;

    const user = { firstName, lastName };
    localStorage.setItem('user', JSON.stringify(user));
    navigate('/start');

    console.log('Sucsess:', firstName, lastName);
  });
  return container;
}
