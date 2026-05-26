/*filtro de categoria*/
import React from 'react';
import { TouchableOpacity, Text } from 'react-native';
import { styles } from '../css/style';

interface CategoriaProps {
  nome: string;
  ativo: boolean;
}

export default function CategoriaItem({ nome, ativo }: CategoriaProps) {
  return (
    <TouchableOpacity style={[styles.catBox, ativo && styles.catBoxAtivo]}>
      <Text style={[styles.catTexto, ativo && styles.catTextoAtivo]}>{nome}</Text>
    </TouchableOpacity>
  );
}