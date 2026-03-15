import { Document, Page, Text, View, StyleSheet } from '@react-pdf/renderer';

const styles = StyleSheet.create({
  page: {
    padding: 30,
    backgroundColor: '#fafafa',
    fontFamily: 'Helvetica',
  },
  leftColumn: {
    width: '30%',
    paddingRight: 15,
    borderRightWidth: 1,
    borderRightColor: '#ddd',
  },
  rightColumn: {
    width: '70%',
    paddingLeft: 15,
  },
  row: {
    flexDirection: 'row',
  },
  name: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 5,
  },
  contactItem: {
    fontSize: 9,
    color: '#34495e',
    marginBottom: 2,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#2980b9',
    marginTop: 15,
    marginBottom: 5,
    borderBottomWidth: 1,
    borderBottomColor: '#bdc3c7',
    paddingBottom: 2,
  },
  jobTitle: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#2c3e50',
  },
  company: {
    fontSize: 10,
    fontStyle: 'italic',
    color: '#7f8c8d',
    marginBottom: 2,
  },
  date: {
    fontSize: 9,
    color: '#95a5a6',
    marginBottom: 4,
  },
  description: {
    fontSize: 10,
    marginBottom: 8,
    lineHeight: 1.5,
  },
  skill: {
    fontSize: 10,
    marginBottom: 3,
    color: '#2c3e50',
  },
  summary: {
    fontSize: 10,
    lineHeight: 1.5,
    color: '#2c3e50',
  },
});

function CreativeTemplate({ data }) {
  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <View style={styles.row}>
          {/* Left column – personal, contact, skills */}
          <View style={styles.leftColumn}>
            <Text style={styles.name}>{data.firstName} {data.lastName}</Text>
            <Text style={styles.contactItem}>{data.email}</Text>
            <Text style={styles.contactItem}>{data.phone}</Text>

            <Text style={styles.sectionTitle}>Skills</Text>
            {data.skills.map((skill, i) => (
              <Text key={i} style={styles.skill}>• {skill}</Text>
            ))}

            {/* Optional: add a small summary here too, but we'll keep summary on the right */}
          </View>

          {/* Right column – summary, experience, education */}
          <View style={styles.rightColumn}>
            <Text style={styles.sectionTitle}>Summary</Text>
            <Text style={styles.summary}>{data.summary}</Text>

            {data.experience.length > 0 && (
              <>
                <Text style={styles.sectionTitle}>Experience</Text>
                {data.experience.map((job, i) => (
                  <View key={i} wrap={false}>
                    <Text style={styles.jobTitle}>{job.jobTitle}</Text>
                    <Text style={styles.company}>{job.company}</Text>
                    <Text style={styles.date}>{job.startDate} – {job.endDate}</Text>
                    <Text style={styles.description}>{job.description}</Text>
                  </View>
                ))}
              </>
            )}

            {data.education.length > 0 && (
              <>
                <Text style={styles.sectionTitle}>Education</Text>
                {data.education.map((edu, i) => (
                  <View key={i} wrap={false}>
                    <Text style={styles.jobTitle}>{edu.degree}</Text>
                    <Text style={styles.company}>{edu.institution}</Text>
                    <Text style={styles.date}>{edu.graduationYear}</Text>
                  </View>
                ))}
              </>
            )}
          </View>
        </View>
      </Page>
    </Document>
  );
}

export default CreativeTemplate;