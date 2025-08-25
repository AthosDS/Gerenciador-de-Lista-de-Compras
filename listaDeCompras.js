// Programa de Lista de Compras usando Arrays

// Inicializa a lista de compras como um array vazio
let listaDeCompras = [];

// Função para adicionar um item à lista
function adicionarItem() {
    const item = prompt("Digite o nome do item que deseja adicionar:");
    if (item) {
        listaDeCompras.push(item);
        alert(`Item "${item}" adicionado com sucesso!`);
    } else {
        alert("Operação cancelada. Nenhum item foi adicionado.");
    }
}

// Função para remover um item da lista pelo índice
function removerItem() {
    if (listaDeCompras.length === 0) {
        alert("A lista de compras está vazia!");
        return;
    }
    
    exibirLista(); // Mostra a lista atual para o usuário ver os índices
    
    const indice = parseInt(prompt("Digite o índice do item que deseja remover:"));
    
    if (isNaN(indice) || indice < 0 || indice >= listaDeCompras.length) {
        alert("Índice inválido!");
        return;
    }
    
    const itemRemovido = listaDeCompras.splice(indice, 1)[0];
    alert(`Item "${itemRemovido}" removido com sucesso!`);
}

// Função para exibir todos os itens da lista
function exibirLista() {
    if (listaDeCompras.length === 0) {
        alert("A lista de compras está vazia!");
        return;
    }
    
    let mensagem = "=== LISTA DE COMPRAS ===\n";
    let indice = 0;
    
    for (const item of listaDeCompras) {
        mensagem += `${indice}: ${item}\n`;
        indice++;
    }
    
    alert(mensagem);
}

// Função para atualizar um item da lista
function atualizarItem() {
    if (listaDeCompras.length === 0) {
        alert("A lista de compras está vazia!");
        return;
    }
    
    exibirLista(); 
    
    const indice = parseInt(prompt("Digite o índice do item que deseja atualizar:"));
    
    if (isNaN(indice) || indice < 0 || indice >= listaDeCompras.length) {
        alert("Índice inválido!");
        return;
    }
    
    const novoItem = prompt(`Digite o novo valor para substituir "${listaDeCompras[indice]}":`); 
    
    if (novoItem) {
        const itemAntigo = listaDeCompras[indice];
        listaDeCompras[indice] = novoItem;
        alert(`Item atualizado com sucesso!\nAntigo: "${itemAntigo}"\nNovo: "${novoItem}"`);
    } else {
        alert("Operação cancelada. Nenhum item foi atualizado.");
    }
}

// Função principal para exibir o menu e processar a escolha do usuário
function menu() {
    while (true) {
        const opcao = prompt(
            "=== GERENCIADOR DE LISTA DE COMPRAS ===\n" +
            "Escolha uma opção:\n" +
            "1. Adicionar item\n" +
            "2. Remover item\n" +
            "3. Exibir lista\n" +
            "4. Atualizar item\n" +
            "5. Sair"
        );
        
        switch (opcao) {
            case "1":
                adicionarItem();
                break;
            case "2":
                removerItem();
                break;
            case "3":
                exibirLista();
                break;
            case "4":
                atualizarItem();
                break;
            case "5":
                alert("Programa finalizado. Até mais!");
                return;
            default:
                alert("Opção inválida! Por favor, escolha uma opção válida.");
        }
    }
}

menu();