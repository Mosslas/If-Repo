const TEXTO_MENU = "Central de Utilidades\n\n1 - Calculadora de descontos\n2 - Calculadora de parcelas\n3 - Simulador de investimentos\n4 - Divisor de despesas\n0 - Sair";

function lerNumero(mensagem) {
	const texto = prompt(mensagem);
	if (texto === null || texto.trim() === "") {
		return NaN;
	}
	return Number(texto.replace(",", "."));
}

function moeda(valor) {
	return valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

function calcularPrecoFinal(preco, desconto) {
	return preco - preco * desconto / 100;
}

function calcularParcela(total, parcelas) {
	return total / parcelas;
}

function calcularSaldoFinal(inicial, aporte, taxa, meses) {
	let saldo = inicial;
	for (let mes = 1; mes <= meses; mes++) {
		saldo = saldo * (1 + taxa / 100) + aporte;
	}
	return saldo;
}

function calcularPorPessoa(total, pessoas) {
	return total / pessoas;
}

function executarDescontos() {
	const preco = lerNumero("Preço original (R$):");
	const desconto = lerNumero("Percentual de desconto (%):");

	if (isNaN(preco) || isNaN(desconto) || preco <= 0 || desconto < 0 || desconto > 100) {
		alert("Dados inválidos. Informe um preço maior que zero e um desconto entre 0 e 100.");
		return;
	}

	const precoFinal = calcularPrecoFinal(preco, desconto);
	alert(`Preço original: ${moeda(preco)}\nDesconto: ${desconto}%\nValor economizado: ${moeda(preco - precoFinal)}\nPreço final: ${moeda(precoFinal)}`);
}

function executarParcelas() {
	const total = lerNumero("Valor total da compra (R$):");
	const parcelas = lerNumero("Quantidade de parcelas:");

	if (isNaN(total) || total <= 0) {
		alert("Valor da compra inválido. Informe um número maior que zero.");
		return;
	}
	if (!Number.isInteger(parcelas) || parcelas < 1) {
		alert("Quantidade de parcelas inválida. Informe um número inteiro maior que zero.");
		return;
	}

	alert(`Valor total: ${moeda(total)}\nQuantidade de parcelas: ${parcelas}\nValor de cada parcela: ${moeda(calcularParcela(total, parcelas))}`);
}

function executarInvestimento() {
	const inicial = lerNumero("Valor inicial (R$):");
	const aporte = lerNumero("Aporte mensal (R$):");
	const taxa = lerNumero("Taxa de rendimento mensal (%):");
	const meses = lerNumero("Período (meses):");

	if (isNaN(inicial) || isNaN(aporte) || isNaN(taxa) || inicial < 0 || aporte < 0 || taxa < 0
		|| !Number.isInteger(meses) || meses < 1) {
		alert("Dados inválidos. Valores e taxa não podem ser negativos e o período deve ser um número inteiro de meses, maior que zero.");
		return;
	}

	const saldo = calcularSaldoFinal(inicial, aporte, taxa, meses);
	const investido = inicial + aporte * meses;
	alert(`Saldo final: ${moeda(saldo)}\nTotal investido: ${moeda(investido)}\nRendimento obtido: ${moeda(saldo - investido)}`);
}

function executarDivisor() {
	let total = 0;
	let valor;

	do {
		valor = lerNumero("Valor da despesa (R$), ou 0 para encerrar:");
		if (isNaN(valor) || valor < 0) {
			alert("Valor inválido. Informe um número maior que zero, ou 0 para encerrar.");
		} else {
			total += valor;
		}
	} while (valor !== 0);

	if (total === 0) {
		alert("Nenhuma despesa foi informada.");
		return;
	}

	const pessoas = lerNumero("Quantidade de pessoas na divisão:");
	if (!Number.isInteger(pessoas) || pessoas <= 0) {
		alert("Quantidade de pessoas inválida. Informe um número inteiro maior que zero.");
		return;
	}

	alert(`Total das despesas: ${moeda(total)}\nQuantidade de pessoas: ${pessoas}\nValor por pessoa: ${moeda(calcularPorPessoa(total, pessoas))}`);
}

function menu() {
	let opcao;

	do {
		opcao = prompt(TEXTO_MENU);

		switch (opcao) {
			case "1":
				executarDescontos();
				break;
			case "2":
				executarParcelas();
				break;
			case "3":
				executarInvestimento();
				break;
			case "4":
				executarDivisor();
				break;
			case "0":
			case null:
				break;
			default:
				alert("Opção inválida. Escolha um número de 0 a 4.");
		}
	} while (opcao !== "0" && opcao !== null);
}
