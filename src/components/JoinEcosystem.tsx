import { useState, type FormEvent } from "react";

interface FormData {
  name: string;
  location: string;
  enroll: string;
}

interface SignupFormProps {
  title: string;
}

const SignupForm: React.FC<SignupFormProps> = ({ title }) => {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    location: "",
    enroll: "",
  });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    console.log(`${title} form submitted:`, formData);
    // Reset form
    setFormData({ name: "", location: "", enroll: "" });
  };

  return (
    <div className="glass-card p-8 rounded-xl">
      <h3 className="font-header font-black mb-6 uppercase tracking-widest text-sm lg:text-base">
        {title}
      </h3>
      <form className="space-y-4" onSubmit={handleSubmit}>
        <input
          className="w-full bg-white/5 border border-white/10 rounded px-4 py-3 focus:border-bot-red outline-none transition-all text-white"
          placeholder="Name"
          type="text"
          value={formData.name}
          onChange={(e) =>
            setFormData((prev) => ({ ...prev, name: e.target.value }))
          }
        />
        <input
          className="w-full bg-white/5 border border-white/10 rounded px-4 py-3 focus:border-bot-red outline-none transition-all text-white"
          placeholder="Location"
          type="text"
          value={formData.location}
          onChange={(e) =>
            setFormData((prev) => ({ ...prev, location: e.target.value }))
          }
        />
        <input
          className="w-full bg-white/5 border border-white/10 rounded px-4 py-3 focus:border-bot-red outline-none transition-all text-white"
          placeholder="Enroll"
          type="text"
          value={formData.enroll}
          onChange={(e) =>
            setFormData((prev) => ({ ...prev, enroll: e.target.value }))
          }
        />
        <button
          type="submit"
          className="w-full py-4 bg-bot-red font-header font-black uppercase text-sm tracking-widest rounded hover:bg-red-600 transition-colors"
        >
          SIGN UP
        </button>
      </form>
    </div>
  );
};

const formTitles = ["BECOME A JUDGE", "VOLUNTEER", "COMMUNITY MEMBER"];

const JoinEcosystem: React.FC = () => {
  return (
    <section className="py-24 px-4 bg-bot-dark border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl font-header font-black mb-16 text-center tracking-wider">
          JOIN THE ECOSYSTEM
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {formTitles.map((title) => (
            <SignupForm key={title} title={title} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default JoinEcosystem;
