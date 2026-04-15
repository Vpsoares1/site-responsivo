$(document).ready(function () {

    $("#btncompra").click(function () {
        
        Swal.fire({
            title: "Item colocado no carrinho!",
            text: "Obrigado pela preferência!",
            imageUrl: "icons8-carrinho-64.png",
            imageWidth: 150,
            imageHeight: 150,
            imageAlt: "Custom image"
        });

    });


});
