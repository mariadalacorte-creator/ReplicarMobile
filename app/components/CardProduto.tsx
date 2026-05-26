/*componente do card*/
import React from 'react';
import { View, Text, Image, TouchableOpacity } from 'react-native';
import { Link } from 'expo-router';// 1. Importamos o tipo Href para validar a string do link
import type { Href } from 'expo-router';
import { styles } from '../css/style';

interface ProdutoProps {
  id: string;
  nome: string;
  preco: string;
  imagem: string;
}

export default function CardProduto({ id, nome, preco, imagem }: ProdutoProps) {
  // 2. Criamos a URL string combinando os parâmetros do produto
  const urlDestino = `/item?id=${id}&nome=${encodeURIComponent(nome)}&preco=${encodeURIComponent(preco)}&imagem=${encodeURIComponent(imagem)}`;

  return (
    // 3. Forçamos o TypeScript a aceitar a string usando "as Href"
    <Link 
      href={urlDestino as Href} 
      asChild
    >
      <TouchableOpacity style={styles.card}>
        <Image source={{ uri: imagem }} style={styles.cardImagem} />
        <View style={styles.cardInfo}>
          <Text style={styles.cardNome}>{nome}</Text>
          <Text style={styles.cardPreco}>{preco}</Text>
        </View>
      </TouchableOpacity>
    </Link>
  );
}