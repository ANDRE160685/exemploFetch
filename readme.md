aplicação com a api fetch, para carregar recurso de uma url remotamente.

1. npm install -g expo-cli => instalação do Expo CLI globalmente.
2. expo init nome-projeto => para criar o projeto.
3. npm start => para iniciar o projeto.

Detalhamento dos códigos do arquivoo Fetch.js:
-----------------------------------------------

const [carregando, setCarrengando] = useState(true) => para indicar e a lista está sendo carregada.

const [dados, setDados] = useState([]) =>  serve para criar uma variável de estado chamada carregando e uma função setCarregando para atualizá-la, utilizando o hook useState do React. Ela define que o estado inicial de carregando é true, o que é comum para controlar a exibição de elementos que dependem da conclusão de uma operação, como a busca de dados na rede.

useEffect(
        () => {
            fetch ('http//cfbcursos.com.br/filmes.json')
                .then((resp)=>resp.json())
                .then((json)=> setDados(json.filmes))
                .catch(()=> (alert('Erro ao carregar a lista de filmes')))
                .finally(()=> setCarrengando(false))
        }, []
    ) => useEffect:
Este é um React Hook que permite executar efeitos colaterais em componentes funcionais. 
Função anónima () => { ... }:
É o primeiro argumento do useEffect e contém a lógica que será executada. 
fetch('http//cfbcursos.com.br/filmes.json'):
Inicia uma requisição para buscar dados do JSON de filmes. 
.then((resp) => resp.json()):
Converte a resposta da API para JSON. (Nota: o código fornecido tem um erro, deveria ser resp.json(), não resp.json). 
.then((json) => setDados(json.filmes)):
Atualiza o estado do componente (dados) com a lista de filmes obtida da API. 
.catch(() => (alert('Erro ao carregar a lista de filmes'))):
Caso ocorra um erro durante a requisição, um alerta será exibido. 
.finally(() => setCarrengando(false)):
Após a requisição (seja sucesso ou falha), desabilita a exibição de um indicador de carregamento. 
[] (array de dependências):
O segundo argumento do useEffect é um array vazio. Isso garante que a função dentro do useEffect seja executada apenas uma vez, quando o componente é montado (semelhante ao componentDidMount de classes). 

<FlatList
    data={dados}
    keyExtractor={({id}, index)=> id}
    renderItem={({item})=>(
        <Text>
            {item.titulo}, {item.AnoLancamento}
        </Text>
    )}

/> => usa o componente <FlatList /> do React Native para exibir uma lista de itens roláveis de forma eficiente, renderizando apenas os itens visíveis na tela. Ele recebe uma matriz de dados (data={dados}) e, para cada item, usa uma chave única (keyExtractor={({id}, index)=> id}) para identificá-lo e renderiza o texto {item.titulo}, {item.AnoLancamento} usando renderItem. 
Função do componente FlatList

    Exibição de listas:
    FlatList é usado para apresentar listas de dados que podem ser longas e que precisam de rolagem. 

Desempenho otimizado:
Ele utiliza rolagem virtual, o que significa que apenas os itens que estão visíveis na tela são renderizados, melhorando a performance da aplicação, especialmente com grandes quantidades de dados. 

As propriedades no código 

    data={dados}: Esta propriedade recebe um array (dados) que contém os itens a serem exibidos na lista. Cada elemento deste array é um objeto com as informações de um item.
    keyExtractor={({id}, index)=> id}: Esta propriedade é uma função que o FlatList usa para extrair uma chave única de cada item do array data. A chave (id, neste caso) é fundamental para que o React Native possa rastrear e identificar cada item da lista de forma eficiente, especialmente em operações de adição, remoção ou reordenação.
    renderItem={({item})=><Text>{item.titulo}, {item.AnoLancamento}</Text>}: Esta é outra função essencial que define como cada item da lista deve ser exibido. Para cada item (item) do array data, ela retorna um componente <Text> que exibe o título e o ano de lançamento desse item. 

    Quando usar a propriedade keyExtractor no FlatList do React ...

Traduzido — Quando usar a propriedade keyExtractor no FlatList do React Native. ... No React Native, você pode usar o componente Flat...
