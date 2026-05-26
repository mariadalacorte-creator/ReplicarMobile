/*tela do produto*/
import React, { useState } from 'react';
import { View, Text, Image, TouchableOpacity, Modal } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { styles } from './css/style';

export default function Item() {
  const router = useRouter();
  
  // 1. Pegamos os parâmetros brutos da URL
  const params = useLocalSearchParams();
  
  // 2. Função auxiliar simples para garantir que o dado seja apenas UMA string
  const extrairString = (dado: any, valorPadrao: string): string => {
    if (!dado) return valorPadrao;
    if (Array.isArray(dado)) return dado[0]; // Se for um array, pega o primeiro item
    return String(dado);
  };

  // 3. Aplicamos a validação estrita para o TypeScript aceitar sem erros
  const nome = extrairString(params.nome, 'Produto');
  const preco = extrairString(params.preco, 'R$ 0,00');
  const imagem = extrairString(params.imagem, 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?q=80&w=400');
  
  // Estado que gerencia a exibição do Modal
  const [modalVisivel, setModalVisivel] = useState(false);

  return (
    <View style={{ flex: 1, backgroundColor: '#FFF' }}>
      {/* Agora o TypeScript sabe 100% que 'imagem' é uma string pura e aceita a uri */}
      <Image source={{ uri: imagem }} style={styles.imagemBanner} />
      
      <View style={styles.conteudoItem}>
        <Text style={styles.itemNome}>{nome}</Text>
        <Text style={styles.itemPreco}>{preco}</Text>
        
        <Text style={styles.itemDescricao}>
          Receita exclusiva elaborada por mestres padeiros. Feito com fermentação lenta, 
          garantindo leveza e um sabor marcante. Ideal para consumo imediato.
        </Text>

        <TouchableOpacity style={styles.botaoComprar} onPress={() => setModalVisivel(true)}>
          <Text style={styles.textoBotao}>Adicionar ao Pedido</Text>
        </TouchableOpacity>
      </View>

      {/* COMPONENTE MODAL NATIVO */}
      <Modal
        animationType="fade"
        transparent={true}
        visible={modalVisivel}
        onRequestClose={() => setModalVisivel(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            <Text style={{ fontSize: 50 }}>🥐</Text>
            <Text style={styles.modalTitulo}>Sucesso!</Text>
            <Text style={styles.modalTexto}>
              O seu item ({nome}) foi incluído no carrinho.
            </Text>
            
            <TouchableOpacity 
              style={styles.modalBotaoSair} 
              onPress={() => {
                setModalVisivel(false);
                router.replace('/'); 
              }}
            >
              <Text style={styles.textoBotao}>Ok, voltar</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}