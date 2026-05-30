type CategoryCardProps = {
  title: string;
  description: string;
};

export default function CategoryCard({
  title,
  description,
}: CategoryCardProps) {
  return (
    <div className="bg-white rounded-xl p-6 shadow">
      <h3 className="text-xl font-bold mb-2 text-gray-900">{title}</h3>

      <p className="text-gray-600">{description}</p>
    </div>
  );
}
