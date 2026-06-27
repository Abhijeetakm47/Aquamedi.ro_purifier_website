import {
  Html,
  Head,
  Body,
  Container,
  Section,
  Text,
  Heading,
  Hr,
  Row,
  Column,
} from '@react-email/components';

interface OrderItem {
  product_name: string;
  quantity: number;
  total_price: number;
}

interface OrderConfirmEmailProps {
  orderId: string;
  customerName: string;
  items: OrderItem[];
  total: number;
  shippingAddress: string;
}

export default function OrderConfirmEmail({
  orderId,
  customerName,
  items,
  total,
  shippingAddress,
}: OrderConfirmEmailProps) {
  return (
    <Html>
      <Head />
      <Body style={main}>
        <Container style={container}>
          <Heading style={heading}>Order Confirmed!</Heading>
          <Text style={subtext}>
            Thank you for your purchase, {customerName}
          </Text>
          <Hr style={hr} />

          <Section>
            <Text style={label}>Order ID</Text>
            <Text style={value}>{orderId}</Text>
          </Section>

          <Section>
            <Text style={label}>Order Summary</Text>
            {items.map((item, i) => (
              <Row key={i} style={itemRow}>
                <Column>
                  <Text style={value}>
                    {item.product_name} × {item.quantity}
                  </Text>
                </Column>
                <Column align="right">
                  <Text style={value}>
                    ₹{item.total_price.toLocaleString('en-IN')}
                  </Text>
                </Column>
              </Row>
            ))}
          </Section>

          <Section>
            <Text style={label}>Total Paid</Text>
            <Text style={totalText}>₹{total.toLocaleString('en-IN')}</Text>
          </Section>

          <Section>
            <Text style={label}>Delivery Address</Text>
            <Text style={value}>{shippingAddress}</Text>
          </Section>

          <Hr style={hr} />
          <Text style={footer}>
            We&apos;ll notify you when your order ships. For queries, contact
            support@aquamedi.co.in
          </Text>
        </Container>
      </Body>
    </Html>
  );
}

const main = {
  backgroundColor: '#0f172a',
  fontFamily: 'system-ui, sans-serif',
};

const container = {
  margin: '0 auto',
  padding: '32px',
  maxWidth: '560px',
  backgroundColor: '#1e293b',
  borderRadius: '16px',
};

const heading = {
  color: '#0ea5e9',
  fontSize: '24px',
  fontWeight: '700' as const,
  margin: '0 0 8px',
};

const subtext = {
  color: '#94a3b8',
  fontSize: '14px',
  margin: '0',
};

const hr = {
  borderColor: 'rgba(14,165,233,0.2)',
  margin: '24px 0',
};

const label = {
  color: '#64748b',
  fontSize: '12px',
  textTransform: 'uppercase' as const,
  letterSpacing: '0.05em',
  margin: '0 0 4px',
};

const value = {
  color: '#e2e8f0',
  fontSize: '14px',
  margin: '0 0 8px',
};

const itemRow = {
  marginBottom: '8px',
};

const totalText = {
  color: '#0ea5e9',
  fontSize: '20px',
  fontWeight: '700' as const,
  margin: '0',
};

const footer = {
  color: '#64748b',
  fontSize: '12px',
  textAlign: 'center' as const,
};
