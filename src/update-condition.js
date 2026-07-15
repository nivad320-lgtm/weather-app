const conditionPara = document.createElement('p');
conditionPara.setAttribute('id', 'conditionPara')

const updateCondition = (para, condition, div) => {
    para.textContent = `${condition}`;
    div.appendChild(para);
}

export { conditionPara, updateCondition }