import bc from 'bcrypt';

console.log(await bc.hash('Woshis!86', 10));
