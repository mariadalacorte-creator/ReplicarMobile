/*home*/
import React from 'react';
import { View, Text, ScrollView, FlatList } from 'react-native';
import { styles } from './css/style';
import CategoriaItem from './components/CategoriaItem';
import CardProduto from './components/CardProduto';

const PRODUTOS_PADARIA = [
  { id: '1', nome: 'Croissant Tradicional', preco: 'R$ 14,00', imagem: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?q=80&w=400' },
  { id: '2', nome: 'Pão Italiano Rústico', preco: 'R$ 24,50', imagem: 'https://images.unsplash.com/photo-1549931319-a545dcf3bc73?q=80&w=400' },
  { id: '3', nome: 'Bolo de Chocolate Caseiro', preco: 'R$ 18,00', imagem: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?q=80&w=400' },
];

export default function Index() {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.saudacao}>Bem-vindo à</Text>
        <Text style={styles.tituloHome}>Simple Bakery</Text>
      </View>

      {/* ScrollView horizontal nativo exigido nos critérios da atividade */}
      <View style={{ height: 55 }}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.catList}>
          <CategoriaItem nome="Todos" ativo={true} />
          <CategoriaItem nome="Pães artesanais" ativo={false} />
          <CategoriaItem nome="Doces" ativo={false} />
          <CategoriaItem nome="Bebidas" ativo={false} />
        </ScrollView>
      </View>

      <Text style={styles.secaoTitulo}>Menu Principal</Text>

      {/* Listagem com FlatList */}
      <FlatList
        data={PRODUTOS_PADARIA}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <CardProduto 
            id={item.id} 
            nome={item.nome} 
            preco={item.preco} 
            imagem={item.imagem} 
          />
        )}
        contentContainerStyle={styles.listaProdutos}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}