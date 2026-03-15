import { Document, Page, Text, View, StyleSheet, Font } from '@react-pdf/renderer';

// Optional: register a serif font (Times New Roman is built-in as 'Times-Roman')
Font.register({
  family: 'Times-Roman',
  fonts: [
    { src: 'https://fonts.cdnfonts.com/s/15047/TimesNewRoman.woff' } // fallback to built-in if unavailable
  ]
});

const styles = StyleSheet.create({
  page: {
    padding: 40,
    fontFamily: 'Times-Roman',
    fontSize: 12,
  },
  header: {
    fontSize: 28,
    marginBottom: 10,
    textAlign: 'center',
    fontWeight: 'bold',
    borderBottomWidth: 2,
    borderBottomColor: '#333',
    paddingBottom: 5,
  },
  contact: {
    fontSize: 11,
    textAlign: 'center',
    marginBottom: 20,
    color: '#555',
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginTop: 15,
    marginBottom: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#aaa',
    paddingBottom: 3,
    textTransform: 'uppercase',
  },
  itemTitle: {
    fontSize: 13,
    fontWeight: 'bold',
    marginTop: 8,
  },
  itemSubtitle: {
    fontSize: 11,
    fontStyle: 'italic',
    color: '#555',
    marginBottom: 3,
  },
  text: {
    fontSize: 11,
    marginBottom: 2,
    lineHeight: 1.4,
  },
  skills: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 5,
  },
  skill: {
    fontSize: 11,
    backgroundColor: '#f0f0f0',
    padding: '3 6',
    marginRight: 5,
    marginBottom: 5,
  },
});

function ClassicTemplate({ data }) {
  return (
    <Document>
      <Page size="A4" style={styles.page}>
        {/* Header */}
        <Text style={styles.header}>{data.firstName} {data.lastName}</Text>
        <Text style={styles.contact}>{data.email}  |  {data.phone}</Text>

        {/* Summary */}
        <Text style={styles.sectionTitle}>Professional Summary</Text>
        <Text style={styles.text}>{data.summary}</Text>

        {/* Experience */}
        {data.experience.length > 0 && (
          <>
            <Text style={styles.sectionTitle}>Work Experience</Text>
            {data.experience.map((job, i) => (
              <View key={i} wrap={false}>
                <Text style={styles.itemTitle}>{job.jobTitle}</Text>
                <Text style={styles.itemSubtitle}>{job.company}  |  {job.startDate} – {job.endDate}</Text>
                <Text style={styles.text}>{job.description}</Text>
              </View>
            ))}
          </>
        )}

        {/* Education */}
        {data.education.length > 0 && (
          <>
            <Text style={styles.sectionTitle}>Education</Text>
            {data.education.map((edu, i) => (
              <View key={i} wrap={false}>
                <Text style={styles.itemTitle}>{edu.degree}</Text>
                <Text style={styles.itemSubtitle}>{edu.institution}  |  {edu.graduationYear}</Text>
              </View>
            ))}
          </>
        )}

        {/* Skills */}
        {data.skills.length > 0 && (
          <>
            <Text style={styles.sectionTitle}>Skills</Text>
            <View style={styles.skills}>
              {data.skills.map((skill, i) => (
                <Text key={i} style={styles.skill}>{skill}</Text>
              ))}
            </View>
          </>
        )}
      </Page>
    </Document>
  );
}

export default ClassicTemplate;