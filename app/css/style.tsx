/*estilização*/
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  // Estrutura Base e Home
  container: {
    flex: 1,
    backgroundColor: '#FAF7F2', // Cor off-white idêntica ao design do Behance
    paddingHorizontal: 20,
    paddingTop: 50,
  },
  header: {
    marginBottom: 20,
  },
  saudacao: {
    fontSize: 16,
    color: '#888',
  },
  tituloHome: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#4A3E3D', // Tom castanho escuro colonial
  },
  catList: {
    marginBottom: 25,
    height: 45,
  },
  secaoTitulo: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#4A3E3D',
    marginBottom: 15,
  },
  listaProdutos: {
    paddingBottom: 20,
  },

  // Componente: CategoriaItem
  catBox: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
    backgroundColor: '#F5F5F5',
    marginRight: 10,
    height: 40,
  },
  catBoxAtivo: {
    backgroundColor: '#D2A279', // Destaque marrom pastel
  },
  catTexto: {
    color: '#666',
    fontWeight: '600',
  },
  catTextoAtivo: {
    color: '#FFF',
  },

  // Componente: CardProduto
  card: {
    backgroundColor: '#FFF',
    borderRadius: 15,
    padding: 12,
    marginBottom: 15,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  cardImagem: {
    width: 80,
    height: 80,
    borderRadius: 10,
    backgroundColor: '#EEE',
  },
  cardInfo: {
    marginLeft: 15,
    flex: 1,
  },
  cardNome: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  cardPreco: {
    fontSize: 14,
    color: '#D2A279',
    marginTop: 5,
    fontWeight: '600',
  },

  // Tela: Item (Detalhes)
  imagemBanner: {
    width: '100%',
    height: 320,
  },
  conteudoItem: {
    padding: 25,
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    backgroundColor: '#FFF',
    marginTop: -30,
    flex: 1,
  },
  itemNome: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#4A3E3D',
  },
  itemPreco: {
    fontSize: 20,
    color: '#D2A279',
    fontWeight: '700',
    marginVertical: 10,
  },
  itemDescricao: {
    fontSize: 15,
    color: '#666',
    lineHeight: 22,
    marginBottom: 30,
  },
  botaoComprar: {
    backgroundColor: '#4A3E3D',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 'auto',
  },
  textoBotao: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: 'bold',
  },

  // Janela Modal Nativa (Bloqueio de Fundo)
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)', // Escurece o fundo
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContainer: {
    width: '80%',
    backgroundColor: '#FFF',
    borderRadius: 20,
    padding: 25,
    alignItems: 'center',
    elevation: 5,
  },
  modalTitulo: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#4A3E3D',
    marginVertical: 15,
  },
  modalTexto: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    marginBottom: 20,
  },
  modalBotaoSair: {
    backgroundColor: '#D2A279',
    paddingVertical: 10,
    paddingHorizontal: 30,
    borderRadius: 10,
  },
});