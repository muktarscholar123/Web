export default function PageContainer({ children, className = '', as: Tag = 'div' }) {
  const classes = ['page-container', className].filter(Boolean).join(' ');
  return <Tag className={classes}>{children}</Tag>;
}
