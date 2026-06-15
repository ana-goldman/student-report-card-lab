import {
  Divider,
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
  Typography,
} from '@mui/material'
import GradeBadge from '../GradeBadge/GradeBadge'

const tableSx = { overflowX: 'auto' }
const evenRowSx = { backgroundColor: 'rgb(249 250 251)' }
const oddRowSx = { backgroundColor: 'transparent' }
const dividerSx = { my: '1.5rem' }
const strongGpaSx = { color: '#16a34a', fontWeight: 'bold' }
const needsImprovementGpaSx = { color: '#dc2626', fontWeight: 'bold' }

function ReportCard({ student }) {
  const totalScore = student.grades.reduce((sum, grade) => sum + grade.score, 0)
  const averageScore = totalScore / student.grades.length
  const gpaSx = averageScore >= 80 ? strongGpaSx : needsImprovementGpaSx
  
  return (
    <div className="max-w-2xl mx-auto p-4 md:p-8 bg-white rounded-xl shadow-lg animate-[fadeIn_200ms_ease-out]">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">
        {student.name}
      </h2>
      
      <div>
        <Table sx={tableSx} aria-label={`${student.name} grades`}>
          <TableHead>
            <TableRow>
              <TableCell>Subject</TableCell>
              <TableCell>Score</TableCell>
              <TableCell>Grade</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {student.grades.map((grade, index) => (
              <TableRow
                key={grade.subject}
                sx={index % 2 === 0 ? evenRowSx : oddRowSx}
              >
                <TableCell>{grade.subject}</TableCell>
                <TableCell>{grade.score}</TableCell>
                <TableCell>
                  <GradeBadge score={grade.score} />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
      
      <div>
        <Divider sx={dividerSx} />
        <div className="flex items-center gap-3">
          <Typography variant="h6">Overall GPA:</Typography>
          <Typography
            variant="h4"
            sx={gpaSx}
          >
            {averageScore}
          </Typography>
        </div>
      </div>
    </div>
  )
}

export default ReportCard
