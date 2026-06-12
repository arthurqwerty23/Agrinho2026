// Função para scroll suave ao clicar no botão do topo
function scrollToSection(id) {
    document.getElementById(id).scrollIntoView({ behavior: 'smooth' });
}

// Função do simulador interativo
function calcularImpacto() {
    const hectares = document.getElementById('tamanho-propriedade').value;
    const pratica = document.getElementById('pratica-sustentavel').value;
    const resultadoDiv = document.getElementById('resultado-simulacao');

    // Validação simples de preenchimento
    if (!hectares || hectares <= 0) {
        resultadoDiv.style.display = 'block';
        resultadoDiv.style.borderColor = '#d32f2f';
        resultadoDiv.innerHTML = '<strong>Aviso:</strong> Por favor, insira um número válido de hectares para realizar o cálculo.';
        return;
    }

    let mensagem = '';
    resultadoDiv.style.borderColor = 'var(--verde-principal)';

    // Lógica baseada na escolha do usuário
    if (pratica === 'direto') {
        const aguaEconomizada = hectares * 15000; // Cálculo fictício para o exemplo
        mensagem = `<strong>Resultado:</strong> Implementando o Plantio Direto em seus <strong>${hectares} hectares</strong>, estima-se uma redução drástica na erosão do solo e uma economia indireta de até <strong>${aguaEconomizada.toLocaleString('pt-BR')} litros de água</strong> por safra devido à retenção de umidade!`;
    } else if (pratica === 'solar') {
        const co2Evitado = hectares * 250; // Cálculo fictício
        mensagem = `<strong>Resultado:</strong> Ao abastecer as operações de <strong>${hectares} hectares</strong> com energia solar, a propriedade deixa de emitir cerca de <strong>${co2Evitado.toLocaleString('pt-BR')} kg de CO₂</strong> na atmosfera por ano, acelerando a descarbonização do agro paranaense!`;
    } else if (pratica === 'residuos') {
        const aduboGerado = hectares * 1.5; // Cálculo fictício
        mensagem = `<strong>Resultado:</strong> Com o manejo e compostagem corretos dos resíduos orgânicos, sua área de <strong>${hectares} hectares</strong> pode gerar até <strong>${aduboGerado.toLocaleString('pt-BR')} toneladas de biofertilizante natural</strong> de alta qualidade, reduzindo a dependência de insumos químicos importados.`;
    }

    // Exibe o bloco de resultado e injeta o texto gerado
    resultadoDiv.style.display = 'block';
    resultadoDiv.innerHTML = mensagem;
}