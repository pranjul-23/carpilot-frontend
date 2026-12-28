import { UserRole } from "@/types/auth";
interface RoleSwitcherType {
  role: UserRole;
  onRoleChange: (role: UserRole) => void;
}

const userRoles: UserRole[] = ["DRIVER", "CUSTOMER"] as const;

export default function RoleSwitcher({ role, onRoleChange }: RoleSwitcherType) {
  return (
    <div className="mb-6 grid grid-cols-2 rounded-lg bg-slate-100 p-1">
      {userRoles.map((item) => (
        <button
          key={item}
          type="button"
          onClick={() => onRoleChange(item)}
          className={`rounded-md py-2 text-sm font-medium transition cursor-pointer ${
            role === item
              ? "bg-white text-slate-900 shadow-xs"
              : "text-slate-600 hover:text-slate-900"
          }`}
        >
          {item === "DRIVER" ? "Driver" : "Customer"}
        </button>
      ))}
    </div>
  );
}
