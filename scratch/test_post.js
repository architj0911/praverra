async function testPost() {
  try {
    const res = await fetch('http://localhost:3000/api/reviews', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        productId: 'praverra-tile-drainer-black',
        rating: 5,
        title: 'Excellent build quality',
        comment: 'This product fits perfectly and drains very fast.',
        email: 'tester' + Math.random().toString(36).substring(7) + '@test.com',
        name: 'Developer Test'
      })
    });
    const status = res.status;
    const body = await res.json();
    console.log('Status Code:', status);
    console.log('Response Body:', body);
  } catch (error) {
    console.error('Fetch Error:', error);
  }
}

testPost();
