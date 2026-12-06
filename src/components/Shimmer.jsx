// One reusable placeholder block. Size it with className.
const Shimmer = ({ className = "" }) => (
  <div className={ `shimmer rounded ${className}` } aria-hidden="true" />
);

export default Shimmer;