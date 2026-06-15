import { styled } from '@mui/material/styles'

const gradeMeta = {
  A: { color: '#22c55e' },
  B: { color: '#3b82f6' },
  C: { color: '#f97316' },
  D: { color: '#ef4444' },
  F: { color: '#ef4444' },
}

const getLetterGrade = (score) => {
  if (score >= 90) return 'A'
  if (score >= 80) return 'B'
  if (score >= 70) return 'C'
  if (score >= 60) return 'D'
  return 'F'
}

const Badge = styled('span', {
  shouldForwardProp: (prop) => prop !== 'grade',
})(({ grade }) => ({
  padding: '0.25rem 0.75rem',
  borderRadius: '12px',
  fontWeight: 600,
  color: '#ffffff',
  backgroundColor: gradeMeta[grade].color,
}))

function GradeBadge({ score }) {
  const letterGrade = getLetterGrade(score)

  return (
    <Badge grade={letterGrade} aria-label={`Grade ${letterGrade} for score ${score}`}>
      {letterGrade}
    </Badge>
  )
}

export default GradeBadge
