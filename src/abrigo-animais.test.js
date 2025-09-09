import { AbrigoAnimais } from "./abrigo-animais";

describe('Abrigo de Animais', () => {
  test('Deve rejeitar animal inválido', () => {
    const resultado = new AbrigoAnimais().encontraPessoas('CAIXA,RATO', 'RATO,BOLA', 'Lulu');
    expect(resultado.erro).toBe('Animal inválido');
    expect(resultado.lista).toBeFalsy();
  });

  test('Bola deve ser adotado por Pessoa 1', () => {
    const resultado = new AbrigoAnimais().encontraPessoas('CAIXA,NOVELO', 'RATO,BOLA', 'Bola');
    expect(resultado.lista[0]).toBe('Bola - pessoa 1');
    expect(resultado.lista.length).toBe(1);
    expect(resultado.erro).toBeFalsy()
  });

  test('Deve rejeitar animal inválido e aceitar válido, Lulu & Bola', () => {
    const resultado = new AbrigoAnimais().encontraPessoas('CAIXA,NOVELO', 'RATO,BOLA', 'Lulu,Bola');
    expect(resultado.lista[0]).toBe('Bola - pessoa 1')
    expect(resultado.lista.length).toBe(1);
    expect(resultado.erro).toBe('Animal inválido');
  });

  test('Deve encontrar pessoa2 para Fofo', () => {
    const resultado = new AbrigoAnimais().encontraPessoas('BOLA,LASER',
      'BOLA,NOVELO,RATO,LASER', 'Fofo');

      expect(resultado.lista[0]).toBe('Fofo - pessoa 2');
      expect(resultado.lista.length).toBe(1);
      expect(resultado.erro).toBeFalsy();
  });

  test('Deve encontrar pessoa para um animal', () => {
    const resultado = new AbrigoAnimais().encontraPessoas(
      'RATO,BOLA', 'RATO,NOVELO', 'Rex,Fofo');
      expect(resultado.lista[0]).toBe('Fofo - abrigo');
      expect(resultado.lista[1]).toBe('Rex - pessoa 1');
      expect(resultado.lista.length).toBe(2);
      expect(resultado.erro).toBeFalsy();
  });

    test('Duas pessoas podem adotar mimi, então ele deve permanecer no abrigo', () => {
    const resultado = new AbrigoAnimais().encontraPessoas('BOLA,LASER',
      'BOLA,NOVELO,RATO,LASER', 'Mimi');

      expect(resultado.lista[0]).toBe('Mimi - abrigo');
      expect(resultado.lista.length).toBe(1);
      expect(resultado.erro).toBeFalsy();
  });

  test('Deve encontrar pessoa para um animal intercalando brinquedos', () => {
    const resultado = new AbrigoAnimais().encontraPessoas('BOLA,LASER',
      'BOLA,NOVELO,RATO,LASER', 'Mimi,Fofo,Rex,Bola');

      expect(resultado.lista[0]).toBe('Bola - abrigo');
      expect(resultado.lista[1]).toBe('Fofo - pessoa 2');
      expect(resultado.lista[2]).toBe('Mimi - abrigo');
      expect(resultado.lista[3]).toBe('Rex - abrigo');
      expect(resultado.lista.length).toBe(4);
      expect(resultado.erro).toBeFalsy();
  });

  test('Loco deve ser mantido no abrigo', () => {
    const resultado = new AbrigoAnimais().encontraPessoas('CAIXA,RATO', 'RATO,SKATE', 'Loco');
    expect(resultado.lista[0]).toBe('Loco - abrigo')
    expect(resultado.lista.length).toBe(1)
    expect(resultado.erro).toBeFalsy()
  });

  test('Loco não deve se importar pela ordem de seus brinquedos caso Pessoa 2 adote Bebe', () => {
    const resultado = new AbrigoAnimais().encontraPessoas('CAIXA,RATO', 'LASER,RATO,BOLA,SKATE', 'Bebe,Loco');
    expect(resultado.lista[0]).toBe('Bebe - pessoa 2')
    expect(resultado.lista[1]).toBe('Loco - pessoa 2')
    expect(resultado.lista.length).toBe(2)
    expect(resultado.erro).toBeFalsy()
  });

    test('Gatos não devem compartilhar os mesmos brinquedos tendo o mesmo tutor', () => {
    const resultado = new AbrigoAnimais().encontraPessoas('RATO,BOLA,LASER', 'SKATE', 'Mimi,Um,Zero');
    expect(resultado.lista[0]).toBe('Mimi - pessoa 1')
    expect(resultado.lista[1]).toBe('Um - pessoa 1')
    expect(resultado.lista[2]).toBe('Zero - abrigo')
    expect(resultado.lista.length).toBe(3)
    expect(resultado.erro).toBeFalsy()
  });
});
