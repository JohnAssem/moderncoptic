function downloadBox(downloadFunc = (fileName, type) => {}) {
    function achieve() {
        if (input.value) {
            box.remove();
            downloadFunc(input.value, selectedType);
        } else {
            input.style.borderColor = 'red';
            input.focus();
        }
    }

    let selectedType = 'JSON';

    // Main box
    const box = document.createElement('div');
    box.classList.add('download-box');

    const titleContainer = document.createElement('div');
    titleContainer.classList.add('title-container');
    
    // Title
    const h3 = document.createElement('h3');
    h3.textContent = 'Save as';
    titleContainer.appendChild(h3);

    // Close button
    const close = document.createElement('i');
    close.classList.add('fa-regular', 'fa-xmark');
    close.addEventListener('click', () => box.remove());
    titleContainer.appendChild(close);

    box.appendChild(titleContainer);

    // File type selector
    const fileTypeWrapper = document.createElement('div');
    fileTypeWrapper.classList.add('file-types-container');
    ['TXT', 'JSON', 'XML'].forEach(type => {
        const option = document.createElement('label');
        option.htmlFor = type.toLocaleLowerCase() + '-radio';
        option.classList.add('option');
        
        const radio = document.createElement('input');
        radio.type = 'radio';
        radio.name = 'fileType';
        radio.id = type.toLocaleLowerCase() + '-radio';
        radio.value = type;
        if (type === 'JSON') radio.checked = true;
        
        radio.addEventListener('change', () => {
            selectedType = type;
        });

        const label = document.createElement('label');
        label.htmlFor = type.toLocaleLowerCase() + '-radio';

        option.appendChild(radio);
        label.textContent = type;
        option.appendChild(label);
        fileTypeWrapper.appendChild(option);
    });
    box.appendChild(fileTypeWrapper);

    // File name input
    const input = document.createElement('input');
    input.type = 'text';
    input.id = 'fileName';
    input.placeholder = 'Enter file name';
    input.value = 'coptic_text';
    input.addEventListener('keydown', (event) => {
        if (event.key === 'Enter') {
            achieve();
        }
    });
    box.appendChild(input);

    // Buttons container
    const btns = document.createElement('div');
    btns.classList.add('controls');

    const cancel = document.createElement('button');
    cancel.textContent = 'Cancel';
    cancel.classList.add('cancel-button');
    cancel.addEventListener('click', () => box.remove());
    btns.appendChild(cancel);

    const confirm = document.createElement('button');
    confirm.textContent = 'Download';
    confirm.classList.add('confirm-button');
    confirm.addEventListener('click', achieve);
    btns.appendChild(confirm);

    box.appendChild(btns);
    document.body.appendChild(box);
    input.focus();
}

function download(content, filename, type) {
    const element = document.createElement('a');
    element.setAttribute('href', 'data:text/plain;charset=utf-8,' + encodeURIComponent(content));
    element.setAttribute('download', `${filename}.${type}`);
    element.style.display = 'none';
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
}