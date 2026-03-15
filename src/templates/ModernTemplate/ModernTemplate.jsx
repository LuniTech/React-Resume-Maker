import { Document, Page, Text, View, StyleSheet } from '@react-pdf/renderer';

const styles = StyleSheet.create({
  page: { padding: 30 },
  header: { fontSize: 24, marginBottom: 10 },
  section: { marginBottom: 10 },
  subheader: { fontSize: 16, marginTop: 10, marginBottom: 5, fontWeight: 'bold' },
  text: { fontSize: 12, marginBottom: 2 },
});

function ModernTemplate({ data }) {
  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <Text style={styles.header}>{data.firstName} {data.lastName}</Text>
        <Text style={styles.text}>Email: {data.email}</Text>
        <Text style={styles.text}>Phone: {data.phone}</Text>

        <Text style={styles.subheader}>Summary</Text>
        <Text style={styles.text}>{data.summary}</Text>

        {data.experience.length > 0 && (
          <>
            <Text style={styles.subheader}>Work Experience</Text>
            {data.experience.map((job, i) => (
              <View key={i}>
                <Text style={{ fontWeight: 'bold' }}>{job.jobTitle} at {job.company}</Text>
                <Text>{job.startDate} – {job.endDate}</Text>
                <Text>{job.description}</Text>
              </View>
            ))}
          </>
        )}

        {/* Education and Skills similarly */}
      </Page>
    </Document>
  );
}

export default ModernTemplate;