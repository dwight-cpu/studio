
import {
  Body,
  Container,
  Head,
  Heading,
  Hr,
  Html,
  Preview,
  Section,
  Text,
  Row,
  Column
} from "@react-email/components";
import * as React from "react";
import type { CartItem as CartContextItem } from '@/context/cart-context';

type CartItem = Omit<CartContextItem, 'price'> & { price: number };

interface ServiceRequestEmailProps {
  cartItems: CartItem[];
  total: number;
}

const main = {
  backgroundColor: "#f6f9fc",
  fontFamily:
    '-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,"Helvetica Neue",Ubuntu,sans-serif',
};

const container = {
  backgroundColor: "#ffffff",
  margin: "0 auto",
  padding: "20px 0 48px",
  marginBottom: "64px",
};

const box = {
  padding: "0 48px",
};

const h1 = {
  color: "#333",
  fontSize: "24px",
  fontWeight: "bold",
  textAlign: "center" as const,
  margin: "30px 0",
};

const text = {
  color: "#555",
  fontSize: "14px",
  lineHeight: "24px",
};

const hr = {
  borderColor: "#e6ebf1",
  margin: "20px 0",
};

const footer = {
  color: "#8898aa",
  fontSize: "12px",
  lineHeight: "16px",
};

export const ServiceRequestEmail = ({
  cartItems,
  total,
}: ServiceRequestEmailProps) => {
  const formattedTotal = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(total);

  return (
    <Html>
      <Head />
      <Preview>Your Service Request Summary from Letnix</Preview>
      <Body style={main}>
        <Container style={container}>
          <Section style={box}>
            <Heading style={h1}>Your Service Request Summary</Heading>
            <Text style={text}>
              Thank you for initiating a service request with Letnix IT Marketplace. Below is a summary of the items you requested. The respective provider(s) will be in touch with you shortly to finalize the details and provide a formal contract.
            </Text>
            <Hr style={hr} />
            
            {cartItems.map((item) => (
                <Section key={item.id} style={{marginBottom: '15px'}}>
                    <Text style={{...text, fontWeight: 'bold', margin: 0}}>{item.name}</Text>
                    <Text style={{...text, color: '#777', margin: '2px 0'}}>Provider: {item.provider}</Text>
                    <Row>
                        <Column><Text style={{...text, margin: 0}}>Quantity: {item.quantity}</Text></Column>
                        <Column style={{textAlign: 'right'}}><Text style={{...text, margin: 0}}>Price: ${(item.price * item.quantity).toFixed(2)}</Text></Column>
                    </Row>
                </Section>
            ))}

            <Hr style={hr} />
            <Section>
                <Row>
                    <Column><Text style={{...text, fontWeight: 'bold'}}>Total Estimated Cost</Text></Column>
                    <Column style={{textAlign: 'right'}}><Text style={{...text, fontWeight: 'bold'}}>{formattedTotal}</Text></Column>
                </Row>
            </Section>

            <Hr style={hr} />
            <Text style={text}>
              This is an automated notification. Please do not reply to this email. If you have any questions, feel free to visit our platform.
            </Text>
            <Text style={footer}>
              Letnix IT Marketplace
            </Text>
          </Section>
        </Container>
      </Body>
    </Html>
  );
};

export default ServiceRequestEmail;

    