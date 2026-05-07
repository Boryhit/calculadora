function validarNumero(numero)
{
    const num = parseFloat(numero);
    return !isNaN(num);
}

module.exports = validarNumero;