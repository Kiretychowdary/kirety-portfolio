import {
  Body,
  Container,
  Head,
  Heading,
  Html,
  Preview,
  Section,
  Text,
} from "@react-email/components";

export function ContactNotification({
  name,
  email,
  subject,
  message,
}: {
  name: string;
  email: string;
  subject?: string;
  message: string;
}) {
  return (
    <Html>
      <Head />
      <Preview>New contact form message from {name}</Preview>
      <Body style={{ backgroundColor: "#fdfaf6", fontFamily: "sans-serif" }}>
        <Container
          style={{
            backgroundColor: "#ffffff",
            borderRadius: 16,
            padding: 32,
            margin: "40px auto",
            maxWidth: 480,
            border: "1px solid #ece5f5",
          }}
        >
          <Heading style={{ fontSize: 20, color: "#2b2440" }}>
            New message from your portfolio
          </Heading>
          <Section>
            <Text style={{ color: "#6b6280", margin: "4px 0" }}>
              <strong>From:</strong> {name} ({email})
            </Text>
            {subject && (
              <Text style={{ color: "#6b6280", margin: "4px 0" }}>
                <strong>Subject:</strong> {subject}
              </Text>
            )}
          </Section>
          <Section
            style={{
              marginTop: 16,
              padding: 16,
              backgroundColor: "#fdfaf6",
              borderRadius: 12,
            }}
          >
            <Text style={{ color: "#2b2440", whiteSpace: "pre-wrap" }}>{message}</Text>
          </Section>
        </Container>
      </Body>
    </Html>
  );
}

export default ContactNotification;
