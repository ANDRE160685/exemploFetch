import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, ActivityIndicator } from 'react-native';

export default function App() {

    const [carregando, setCarrengando] = useState(true)

    useEffect(
        () => {
            fetch ('http//cfbcursos.com.br/filmes.json')
                .then((resp)=>resp.json())
                .then((json)=> setDados(json.filmes))
                .catch(()=> (alert('Erro ao carregar a lista de filmes')))
                .finally(()=> setCarrengando(false))
        }, []
    )

    const [dados, setDados] = useState([]) 
    
    return (
        <View>
            {
                carregando ? <ActivityIndicator/>: (
                    <FlatList
                        data={dados}
                        keyExtractor={({id}, index)=> id}
                        renderItem={({item})=>(
                            <Text>
                                {item.titulo}, {item.AnoLancamento}
                            </Text>
                        )}
                    
                    />
                )
            }
            
        </View>
    )
}
