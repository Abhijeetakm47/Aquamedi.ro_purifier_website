import {
  Html,
  Head,
  Body,
  Container,
  Section,
  Text,
  Heading,
  Button,
  Hr,
  Row,
  Column,
} from '@react-email/components';

interface OrderItem {
  product_name: string;
  quantity: number;
  unit_price: number;
  total_price: number;
}

interface OrderAdminEmailProps {
  orderId: string;
  customerName: string;
  customerPhone: string;
  customerEmail: string;
  items: OrderItem[];
  total: number;
  shippingAddress: string;
  adminUrl: string;
}

export default function OrderAdminEmail({
  orderId,
  customerName,
  customerPhone,
  customerEmail,
  items,
  total,
  shippingAddress,
  adminUrl,
}: OrderAdminEmailProps) {
  return (
    <Html>
      <Head />
      <Body style={main}>
        <Container style={container}>
          <Heading style={heading}>New Order Received</Heading>
          <Text style={subtext}>Aquamedi Admin Notification</Text>
          <Hr style={hr} />

          <Section>
            <Text style={label}>Order ID</Text>
            <Text style={value}>{orderId}</Text>
          </Section>

          <Section>
            <Text style={label}>Customer</Text>
            <Text style={value}>{customerName}</Text>
            <Text style={value}>{customerPhone}</Text>
            <Text style={value}>{customerEmail}</Text>
          </Section>

          <Section>
            <Text style={label}>Items</Text>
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
            <Text style={label}>Total</Text>
            <Text style={totalText}>₹{total.toLocaleString('en-IN')}</Text>
          </Section>

          <Section>
            <Text style={label}>Shipping Address</Text>
            <Text style={value}>{shippingAddress}</Text>
          </Section>

          <Section style={btnSection}>
            <Button style={button} href={adminUrl}>
              View in Admin
            </Button>
          </Section>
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

const btnSection = {
  textAlign: 'center' as const,
  marginTop: '24px',
};

const button = {
  backgroundColor: '#0ea5e9',
  color: '#ffffff',
  padding: '12px 24px',
  borderRadius: '10px',
  fontWeight: '600' as const,
  textDecoration: 'none',
};
