import { drizzle } from 'drizzle-orm/node-postgres';
import { Pool } from 'pg';
import {
  categories,
  customers,
  orderItems,
  orders,
  products,
} from './schema.js';

const databaseUrl = process.env.DATABASE_URL;

if (!databaseUrl) {
  throw new Error('DATABASE_URL is required to run the database seed.');
}

const pool = new Pool({ connectionString: databaseUrl });
const db = drizzle({ client: pool });

const categoryData = [
  {
    id: '10000000-0000-4000-8000-000000000001',
    name: 'Eletrônicos',
  },
  {
    id: '10000000-0000-4000-8000-000000000002',
    name: 'Casa e Cozinha',
  },
  {
    id: '10000000-0000-4000-8000-000000000003',
    name: 'Livros',
  },
  {
    id: '10000000-0000-4000-8000-000000000004',
    name: 'Esportes',
  },
  {
    id: '10000000-0000-4000-8000-000000000005',
    name: 'Papelaria',
  },
] satisfies (typeof categories.$inferInsert)[];

const customerData = [
  {
    id: '20000000-0000-4000-8000-000000000001',
    name: 'Ana Silva',
    email: 'ana.silva@example.com',
    city: 'São Paulo',
    state: 'SP',
  },
  {
    id: '20000000-0000-4000-8000-000000000002',
    name: 'Bruno Almeida',
    email: 'bruno.almeida@example.com',
    city: 'Rio de Janeiro',
    state: 'RJ',
  },
  {
    id: '20000000-0000-4000-8000-000000000003',
    name: 'Carla Souza',
    email: 'carla.souza@example.com',
    city: 'Belo Horizonte',
    state: 'MG',
  },
  {
    id: '20000000-0000-4000-8000-000000000004',
    name: 'Diego Santos',
    email: 'diego.santos@example.com',
    city: 'Curitiba',
    state: 'PR',
  },
  {
    id: '20000000-0000-4000-8000-000000000005',
    name: 'Elisa Oliveira',
    email: 'elisa.oliveira@example.com',
    city: 'Salvador',
    state: 'BA',
  },
  {
    id: '20000000-0000-4000-8000-000000000006',
    name: 'Felipe Costa',
    email: 'felipe.costa@example.com',
    city: 'Recife',
    state: 'PE',
  },
  {
    id: '20000000-0000-4000-8000-000000000007',
    name: 'Gabriela Lima',
    email: 'gabriela.lima@example.com',
    city: 'Florianópolis',
    state: 'SC',
  },
  {
    id: '20000000-0000-4000-8000-000000000008',
    name: 'Henrique Rocha',
    email: 'henrique.rocha@example.com',
    city: 'Goiânia',
    state: 'GO',
  },
] satisfies (typeof customers.$inferInsert)[];

const productData = [
  {
    id: '30000000-0000-4000-8000-000000000001',
    name: 'Notebook Pro 14',
    price: '6499.90',
    costPrice: '4850.00',
    stockQuantity: 12,
    categoryId: categoryData[0].id,
  },
  {
    id: '30000000-0000-4000-8000-000000000002',
    name: 'Fone Bluetooth',
    price: '299.90',
    costPrice: '145.00',
    stockQuantity: 45,
    categoryId: categoryData[0].id,
  },
  {
    id: '30000000-0000-4000-8000-000000000003',
    name: 'Teclado Mecânico',
    price: '449.90',
    costPrice: '270.00',
    stockQuantity: 28,
    categoryId: categoryData[0].id,
  },
  {
    id: '30000000-0000-4000-8000-000000000004',
    name: 'Cafeteira Elétrica',
    price: '239.90',
    costPrice: '130.00',
    stockQuantity: 20,
    categoryId: categoryData[1].id,
  },
  {
    id: '30000000-0000-4000-8000-000000000005',
    name: 'Jogo de Panelas',
    price: '589.90',
    costPrice: '350.00',
    stockQuantity: 8,
    categoryId: categoryData[1].id,
  },
  {
    id: '30000000-0000-4000-8000-000000000006',
    name: 'Clean Code',
    price: '109.90',
    costPrice: '58.00',
    stockQuantity: 35,
    categoryId: categoryData[2].id,
  },
  {
    id: '30000000-0000-4000-8000-000000000007',
    name: 'O Hobbit',
    price: '59.90',
    costPrice: '29.00',
    stockQuantity: 50,
    categoryId: categoryData[2].id,
  },
  {
    id: '30000000-0000-4000-8000-000000000008',
    name: 'Bicicleta Urbana',
    price: '1899.90',
    costPrice: '1250.00',
    stockQuantity: 6,
    categoryId: categoryData[3].id,
  },
  {
    id: '30000000-0000-4000-8000-000000000009',
    name: 'Kit de Halteres',
    price: '349.90',
    costPrice: '210.00',
    stockQuantity: 14,
    categoryId: categoryData[3].id,
  },
  {
    id: '30000000-0000-4000-8000-000000000010',
    name: 'Caderno Executivo',
    price: '39.90',
    costPrice: '16.00',
    stockQuantity: 90,
    categoryId: categoryData[4].id,
  },
  {
    id: '30000000-0000-4000-8000-000000000011',
    name: 'Caneta Tinteiro',
    price: '129.90',
    costPrice: '65.00',
    stockQuantity: 25,
    categoryId: categoryData[4].id,
  },
  {
    id: '30000000-0000-4000-8000-000000000012',
    name: 'Mochila para Notebook',
    price: '279.90',
    costPrice: '155.00',
    stockQuantity: 18,
    categoryId: categoryData[4].id,
  },
] satisfies (typeof products.$inferInsert)[];

const orderData = [
  {
    id: '40000000-0000-4000-8000-000000000001',
    customerId: customerData[0].id,
    status: 'delivered',
    totalAmount: '6799.80',
    createdAt: new Date('2026-01-08T13:25:00.000Z'),
  },
  {
    id: '40000000-0000-4000-8000-000000000002',
    customerId: customerData[1].id,
    status: 'shipped',
    totalAmount: '409.80',
    createdAt: new Date('2026-02-14T17:40:00.000Z'),
  },
  {
    id: '40000000-0000-4000-8000-000000000003',
    customerId: customerData[2].id,
    status: 'paid',
    totalAmount: '829.50',
    createdAt: new Date('2026-03-02T10:10:00.000Z'),
  },
  {
    id: '40000000-0000-4000-8000-000000000004',
    customerId: customerData[3].id,
    status: 'cancelled',
    totalAmount: '1899.90',
    createdAt: new Date('2026-04-19T21:05:00.000Z'),
  },
  {
    id: '40000000-0000-4000-8000-000000000005',
    customerId: customerData[4].id,
    status: 'delivered',
    totalAmount: '329.40',
    createdAt: new Date('2026-05-11T14:30:00.000Z'),
  },
  {
    id: '40000000-0000-4000-8000-000000000006',
    customerId: customerData[5].id,
    status: 'processing',
    totalAmount: '1049.70',
    createdAt: new Date('2026-06-23T09:15:00.000Z'),
  },
  {
    id: '40000000-0000-4000-8000-000000000007',
    customerId: customerData[6].id,
    status: 'pending',
    totalAmount: '709.50',
    createdAt: new Date('2026-07-30T19:50:00.000Z'),
  },
  {
    id: '40000000-0000-4000-8000-000000000008',
    customerId: customerData[7].id,
    status: 'delivered',
    totalAmount: '6799.80',
    createdAt: new Date('2026-08-17T12:00:00.000Z'),
  },
  {
    id: '40000000-0000-4000-8000-000000000009',
    customerId: customerData[0].id,
    status: 'refunded',
    totalAmount: '559.80',
    createdAt: new Date('2026-09-05T16:45:00.000Z'),
  },
  {
    id: '40000000-0000-4000-8000-000000000010',
    customerId: customerData[2].id,
    status: 'shipped',
    totalAmount: '619.70',
    createdAt: new Date('2026-10-21T11:35:00.000Z'),
  },
] satisfies (typeof orders.$inferInsert)[];

const orderItemData = [
  {
    id: '50000000-0000-4000-8000-000000000001',
    orderId: orderData[0].id,
    productId: productData[0].id,
    quantity: 1,
    unitPrice: '6499.90',
  },
  {
    id: '50000000-0000-4000-8000-000000000002',
    orderId: orderData[0].id,
    productId: productData[1].id,
    quantity: 1,
    unitPrice: '299.90',
  },
  {
    id: '50000000-0000-4000-8000-000000000003',
    orderId: orderData[1].id,
    productId: productData[1].id,
    quantity: 1,
    unitPrice: '299.90',
  },
  {
    id: '50000000-0000-4000-8000-000000000004',
    orderId: orderData[1].id,
    productId: productData[5].id,
    quantity: 1,
    unitPrice: '109.90',
  },
  {
    id: '50000000-0000-4000-8000-000000000005',
    orderId: orderData[2].id,
    productId: productData[4].id,
    quantity: 1,
    unitPrice: '589.90',
  },
  {
    id: '50000000-0000-4000-8000-000000000006',
    orderId: orderData[2].id,
    productId: productData[6].id,
    quantity: 4,
    unitPrice: '59.90',
  },
  {
    id: '50000000-0000-4000-8000-000000000007',
    orderId: orderData[3].id,
    productId: productData[7].id,
    quantity: 1,
    unitPrice: '1899.90',
  },
  {
    id: '50000000-0000-4000-8000-000000000008',
    orderId: orderData[4].id,
    productId: productData[9].id,
    quantity: 5,
    unitPrice: '39.90',
  },
  {
    id: '50000000-0000-4000-8000-000000000009',
    orderId: orderData[4].id,
    productId: productData[10].id,
    quantity: 1,
    unitPrice: '129.90',
  },
  {
    id: '50000000-0000-4000-8000-000000000010',
    orderId: orderData[5].id,
    productId: productData[8].id,
    quantity: 3,
    unitPrice: '349.90',
  },
  {
    id: '50000000-0000-4000-8000-000000000011',
    orderId: orderData[6].id,
    productId: productData[3].id,
    quantity: 1,
    unitPrice: '239.90',
  },
  {
    id: '50000000-0000-4000-8000-000000000012',
    orderId: orderData[6].id,
    productId: productData[9].id,
    quantity: 2,
    unitPrice: '39.90',
  },
  {
    id: '50000000-0000-4000-8000-000000000013',
    orderId: orderData[6].id,
    productId: productData[11].id,
    quantity: 1,
    unitPrice: '279.90',
  },
  {
    id: '50000000-0000-4000-8000-000000000014',
    orderId: orderData[6].id,
    productId: productData[5].id,
    quantity: 1,
    unitPrice: '109.90',
  },
  {
    id: '50000000-0000-4000-8000-000000000015',
    orderId: orderData[7].id,
    productId: productData[0].id,
    quantity: 1,
    unitPrice: '6499.90',
  },
  {
    id: '50000000-0000-4000-8000-000000000016',
    orderId: orderData[7].id,
    productId: productData[1].id,
    quantity: 1,
    unitPrice: '299.90',
  },
  {
    id: '50000000-0000-4000-8000-000000000017',
    orderId: orderData[8].id,
    productId: productData[11].id,
    quantity: 2,
    unitPrice: '279.90',
  },
  {
    id: '50000000-0000-4000-8000-000000000018',
    orderId: orderData[9].id,
    productId: productData[2].id,
    quantity: 1,
    unitPrice: '449.90',
  },
  {
    id: '50000000-0000-4000-8000-000000000019',
    orderId: orderData[9].id,
    productId: productData[5].id,
    quantity: 1,
    unitPrice: '109.90',
  },
  {
    id: '50000000-0000-4000-8000-000000000020',
    orderId: orderData[9].id,
    productId: productData[6].id,
    quantity: 1,
    unitPrice: '59.90',
  },
] satisfies (typeof orderItems.$inferInsert)[];

const MIN_ROWS = 50;

const ORDER_STATUSES = [
  'pending',
  'processing',
  'paid',
  'shipped',
  'delivered',
  'cancelled',
  'refunded',
] as const;

function seedId(group: number, sequence: number): string {
  return `${group}0000000-0000-4000-8000-${String(sequence).padStart(12, '0')}`;
}

function money(cents: number): string {
  const whole = Math.floor(cents / 100);
  const fraction = String(cents % 100).padStart(2, '0');
  return `${whole}.${fraction}`;
}

function toCents(value: string): number {
  const [whole, fraction = '00'] = value.split('.');
  return Number(whole) * 100 + Number(fraction.padEnd(2, '0').slice(0, 2));
}

function emailFromName(name: string, sequence: number): string {
  const local = name
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '.')
    .replace(/^\.|\.$/g, '');

  return `${local}.${sequence}@example.com`;
}

function requireNames(names: readonly string[], needed: number, label: string) {
  if (names.length < needed) {
    throw new Error(
      `Seed needs ${needed} extra ${label}, but only ${names.length} were provided.`,
    );
  }

  return names.slice(0, needed);
}

const extraCustomerNames = [
  'Igor Pereira',
  'Juliana Ferreira',
  'Kaique Rodrigues',
  'Larissa Martins',
  'Marcelo Gomes',
  'Natália Barbosa',
  'Otávio Ribeiro',
  'Patrícia Carvalho',
  'Rafael Araújo',
  'Sabrina Melo',
  'Thiago Cardoso',
  'Úrsula Teixeira',
  'Vinícius Correia',
  'Wanda Nascimento',
  'Xavier Moreira',
  'Yasmin Freitas',
  'Amanda Cavalcanti',
  'Bernardo Dias',
  'Camila Castro',
  'Daniel Pinto',
  'Eduarda Mendes',
  'Fernando Azevedo',
  'Helena Cunha',
  'Isabela Monteiro',
  'João Campos',
  'Karina Vieira',
  'Lucas Nunes',
  'Marina Ramos',
  'Nicolas Duarte',
  'Olívia Lopes',
  'Pedro Batista',
  'Renata Farias',
  'Samuel Andrade',
  'Tatiane Machado',
  'Valentina Reis',
  'William Borges',
  'Yago Moura',
  'Alice Pires',
  'Caio Tavares',
  'Beatriz Figueiredo',
  'Eduardo Barros',
  'Fernanda Peixoto',
];

const extraLocations = [
  { city: 'Porto Alegre', state: 'RS' },
  { city: 'Fortaleza', state: 'CE' },
  { city: 'Manaus', state: 'AM' },
  { city: 'Belém', state: 'PA' },
  { city: 'Vitória', state: 'ES' },
  { city: 'Natal', state: 'RN' },
  { city: 'João Pessoa', state: 'PB' },
  { city: 'Maceió', state: 'AL' },
  { city: 'São Luís', state: 'MA' },
  { city: 'Teresina', state: 'PI' },
  { city: 'Campo Grande', state: 'MS' },
  { city: 'Cuiabá', state: 'MT' },
  { city: 'Aracaju', state: 'SE' },
  { city: 'Macapá', state: 'AP' },
  { city: 'Boa Vista', state: 'RR' },
  { city: 'Palmas', state: 'TO' },
  { city: 'Rio Branco', state: 'AC' },
  { city: 'Brasília', state: 'DF' },
  { city: 'Campinas', state: 'SP' },
  { city: 'Niterói', state: 'RJ' },
  { city: 'Londrina', state: 'PR' },
  { city: 'Joinville', state: 'SC' },
  { city: 'Uberlândia', state: 'MG' },
  { city: 'Santos', state: 'SP' },
];

const extraProducts = [
  { name: 'Monitor 27 polegadas', categoryIndex: 0 },
  { name: 'Mouse sem fio', categoryIndex: 0 },
  { name: 'Webcam Full HD', categoryIndex: 0 },
  { name: 'SSD 1 TB', categoryIndex: 0 },
  { name: 'Carregador USB-C', categoryIndex: 0 },
  { name: 'Smartwatch', categoryIndex: 0 },
  { name: 'Caixa de som Bluetooth', categoryIndex: 0 },
  { name: 'Tablet 10 polegadas', categoryIndex: 0 },
  { name: 'Roteador Wi-Fi', categoryIndex: 0 },
  { name: 'Headset gamer', categoryIndex: 0 },
  { name: 'Air fryer 4L', categoryIndex: 1 },
  { name: 'Liquidificador', categoryIndex: 1 },
  { name: 'Panela de pressão', categoryIndex: 1 },
  { name: 'Aspirador de pó', categoryIndex: 1 },
  { name: 'Ferro de passar', categoryIndex: 1 },
  { name: 'Jogo de cama casal', categoryIndex: 1 },
  { name: 'Toalha de banho', categoryIndex: 1 },
  { name: 'Luminária de mesa', categoryIndex: 1 },
  { name: 'Organizador de gaveta', categoryIndex: 1 },
  { name: 'Design Patterns', categoryIndex: 2 },
  { name: 'Refatoração', categoryIndex: 2 },
  { name: 'Domain-Driven Design', categoryIndex: 2 },
  { name: '1984', categoryIndex: 2 },
  { name: 'Dom Casmurro', categoryIndex: 2 },
  { name: 'Corda de pular', categoryIndex: 3 },
  { name: 'Bola de futebol', categoryIndex: 3 },
  { name: 'Tênis de corrida', categoryIndex: 3 },
  { name: 'Garrafa térmica', categoryIndex: 3 },
  { name: 'Colchonete de yoga', categoryIndex: 3 },
  { name: 'Marca-texto', categoryIndex: 4 },
  { name: 'Grampeador', categoryIndex: 4 },
  { name: 'Pasta catálogo', categoryIndex: 4 },
  { name: 'Calculadora científica', categoryIndex: 4 },
  { name: 'Agenda 2026', categoryIndex: 4 },
  { name: 'Mochila escolar', categoryIndex: 4 },
  { name: 'Estojo', categoryIndex: 4 },
  { name: 'Régua de metal', categoryIndex: 4 },
  { name: 'Bloco de notas', categoryIndex: 4 },
];

const PRICE_CENTS = [
  2990, 4990, 8990, 12990, 18990, 24990, 45990, 79990, 129990, 249990,
];

const customerRows = [
  ...customerData,
  ...requireNames(
    extraCustomerNames,
    MIN_ROWS - customerData.length,
    'customers',
  ).map((name, index) => {
    const sequence = customerData.length + index + 1;
    const location = extraLocations[index % extraLocations.length];

    return {
      id: seedId(2, sequence),
      name,
      email: emailFromName(name, sequence),
      city: location.city,
      state: location.state,
    };
  }),
] satisfies (typeof customers.$inferInsert)[];

const productsNeeded = MIN_ROWS - productData.length;

if (extraProducts.length < productsNeeded) {
  throw new Error(
    `Seed needs ${productsNeeded} extra products, but only ${extraProducts.length} were provided.`,
  );
}

const productRows = [
  ...productData,
  ...extraProducts.slice(0, productsNeeded).map((product, index) => {
    const sequence = productData.length + index + 1;
    const priceCents =
      PRICE_CENTS[index % PRICE_CENTS.length] + (index % 3) * 1000;
    const costCents = Math.round(priceCents * (0.52 + (index % 5) * 0.04));

    return {
      id: seedId(3, sequence),
      name: product.name,
      price: money(priceCents),
      costPrice: money(costCents),
      stockQuantity: 3 + ((index * 7) % 97),
      categoryId: categoryData[product.categoryIndex].id,
    };
  }),
] satisfies (typeof products.$inferInsert)[];

const extraOrders: (typeof orders.$inferInsert)[] = [];
const extraOrderItems: (typeof orderItems.$inferInsert)[] = [];
let nextItemSequence = orderItemData.length + 1;

for (let offset = 0; offset < MIN_ROWS - orderData.length; offset++) {
  const sequence = orderData.length + offset + 1;
  const orderId = seedId(4, sequence);
  const lineCount = offset % 4 === 0 ? 3 : offset % 2 === 0 ? 2 : 1;
  let totalCents = 0;

  for (let line = 0; line < lineCount; line++) {
    const product = productRows[(offset * 5 + line * 11) % productRows.length];
    const quantity = ((offset + line) % 3) + 1;

    if (!product.id || !product.price) {
      throw new Error('Seed product is missing id or price.');
    }

    totalCents += toCents(product.price) * quantity;
    extraOrderItems.push({
      id: seedId(5, nextItemSequence),
      orderId,
      productId: product.id,
      quantity,
      unitPrice: product.price,
    });
    nextItemSequence += 1;
  }

  extraOrders.push({
    id: orderId,
    customerId: customerRows[offset % customerRows.length].id,
    status: ORDER_STATUSES[offset % ORDER_STATUSES.length],
    totalAmount: money(totalCents),
    createdAt: new Date(
      Date.UTC(
        2026,
        offset % 12,
        (offset % 27) + 1,
        9 + (offset % 10),
        (offset * 7) % 60,
      ),
    ),
  });
}

const orderRows = [
  ...orderData,
  ...extraOrders,
] satisfies (typeof orders.$inferInsert)[];
const orderItemRows = [
  ...orderItemData,
  ...extraOrderItems,
] satisfies (typeof orderItems.$inferInsert)[];

const rowCounts = {
  categories: categoryData.length,
  customers: customerRows.length,
  products: productRows.length,
  orders: orderRows.length,
  order_items: orderItemRows.length,
};

for (const [table, count] of Object.entries(rowCounts)) {
  if (table !== 'categories' && count < MIN_ROWS) {
    throw new Error(
      `Seed for ${table} has ${count} rows; expected at least ${MIN_ROWS}.`,
    );
  }
}

async function seed() {
  await db.transaction(async (tx) => {
    await tx.insert(categories).values(categoryData).onConflictDoNothing();

    await tx.insert(customers).values(customerRows).onConflictDoNothing();

    await tx.insert(products).values(productRows).onConflictDoNothing();

    await tx.insert(orders).values(orderRows).onConflictDoNothing();

    await tx.insert(orderItems).values(orderItemRows).onConflictDoNothing();
  });

  console.info(
    `Database seeded successfully (${rowCounts.categories} categories, ${rowCounts.customers} customers, ${rowCounts.products} products, ${rowCounts.orders} orders, ${rowCounts.order_items} order items).`,
  );
}

try {
  await seed();
} finally {
  await pool.end();
}
