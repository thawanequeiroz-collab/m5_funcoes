const myObject = {
    value: "Função Tradicional",
    
    // Função tradicional: 'this' é o objeto onde o método é chamado (myObject)
    sayThisTraditional: function() {
        console.log("\nTeste 23: Função Tradicional:", this.value); 
        // Dentro do setTimeout, 'this' em modo estrito/módulo ou em JS moderno sem binding 
        // seria undefined ou o objeto global, mas para fins de teste no Node/Browser é útil 
        // ver o comportamento interno:
        setTimeout(function() {
            // 'this' aqui (dentro do callback) NÃO é myObject, é o objeto global (ou undefined no strict mode).
            // Para ver o efeito, vamos tentar acessar 'value' diretamente:
            console.log("Teste 23: setTimeout (Tradicional):", this.value); // undefined (ou valor do global.value se existir)
        }, 100);
    },

    valueArrow: "Arrow Function",
    
    // Arrow Function: 'this' é determinado **lexicamente** (no momento da definição), 
    // herdando o 'this' do escopo circundante (que é myObject).
    sayThisArrow: () => {
        // 'this' aqui é o escopo global (ou window no browser), NÃO myObject.
        // Arrow functions usadas como métodos de objeto NÃO capturam o 'this' do objeto.
        console.log("\nTeste 24: Arrow Function (Método):", this.valueArrow); // undefined (ou valor do global)
    },
    
    // Exemplo **Correto** de Arrow Function capturando 'this' (dentro de uma tradicional)
    contextualMethod: function() {
        const self = this;
        console.log("\nTeste 25: Contexto Tradicional:", self.value); 
        
        // Arrow Function dentro da tradicional. 'this' aqui é o 'this' da tradicional (myObject).
        setTimeout(() => {
            console.log("Teste 25: setTimeout (Arrow - Captura 'this'):", this.value); // Função Tradicional
        }, 200);
    }
};

// Testes
myObject.sayThisTraditional(); 
myObject.sayThisArrow(); 
myObject.contextualMethod(); 

/*
ANÁLISE DO 'THIS':
- **sayThisTraditional**: 'this' aponta para `myObject`. No `setTimeout`, a função de callback tradicional define seu próprio 'this' (geralmente global/undefined), perdendo a referência a `myObject`.
- **sayThisArrow (como método de objeto)**: Em um objeto literal, o 'this' da arrow function não é o objeto, mas o escopo global (`window` no browser ou `global` no Node), pois ela herda o 'this' do escopo onde foi **definida** (que era o escopo global). **Portanto, arrow functions não são boas para métodos de objeto.**
- **contextualMethod com Arrow (no setTimeout)**: A arrow function no `setTimeout` herda o `this` da função `contextualMethod` (que é `myObject`), resolvendo o problema de contexto do `setTimeout` tradicional.
*/