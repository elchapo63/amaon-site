fetch('product.json')
  .then(res => res.json())
  .then(products => {
    const container = document.getElementById('product-list');

    products.forEach(product => {
      const div = document.createElement('div');
      div.className = 'product';
      div.innerHTML = `
        <img src="${product.image}" alt="${product.name}">
        <h3>${product.name}</h3>
        <p>Price: $${product.price}</p>
        <div id="paypal-button-container-${product.id}"></div>
      `;
      container.appendChild(div);

      // Load PayPal Buttons
      paypal.Buttons({
        createOrder: function(data, actions) {
          return actions.order.create({
            purchase_units: [{
              description: product.name,
              amount: {
                currency_code: 'USD',
                value: product.price
              }
            }]
          });
        },
        onApprove: function(data, actions) {
          return actions.order.capture().then(function(details) {
            window.location.href = 'thankyou.html';
          });
        }
      }).render(`#paypal-button-container-${product.id}`);
    });
  });



