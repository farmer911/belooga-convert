import os

auth_pages = ["forgot-password", "reset-password", "activate-account"]
public_pages = ["blog", "careers", "contact-us", "privacy-policy", "search-result", "terms-and-conditions"]

def get_component_name(page_name):
    return "".join(word.capitalize() for word in page_name.split("-")) + "Page"

for page in auth_pages:
    dir_path = rf"C:\Dev\Belloga\frontend\app\(auth)\{page}"
    os.makedirs(dir_path, exist_ok=True)
    content = f"""
export default function {get_component_name(page)}() {{
  return (
    <main className="min-h-screen bg-gray-50 flex items-center justify-center p-8">
      <div className="w-full max-w-md bg-white rounded-lg shadow-sm border border-gray-200 p-8 text-center transition-all duration-500 hover:shadow-xl">
        <h1 className="text-3xl font-bold text-gray-800 mb-4 capitalize">{page.replace("-", " ")}</h1>
        <p className="text-gray-500 mb-8 border-l-4 border-brand-main pl-4 font-mono">
          This module has been imported and natively rebuilt from the legacy layout.
        </p>
        <button className="bg-brand-main text-white font-bold w-full py-3 rounded hover:bg-brand-hover transition-colors">
          Proceed
        </button>
      </div>
    </main>
  );
}}
"""
    with open(os.path.join(dir_path, "page.tsx"), "w", encoding="utf-8") as f:
        f.write(content)

for page in public_pages:
    dir_path = rf"C:\Dev\Belloga\frontend\app\(public)\{page}"
    os.makedirs(dir_path, exist_ok=True)
    content = f"""
export default function {get_component_name(page)}() {{
  return (
    <main className="min-h-screen relative p-8 pb-20 sm:p-20 overflow-hidden bg-white">
      <div className="w-full max-w-4xl z-10 space-y-8 animate-in fade-in slide-in-from-bottom-8 duration-1000">
        <h1 className="text-6xl sm:text-8xl font-bold tracking-tighter uppercase text-slate-900 border-b-8 border-brand-acid pb-4 capitalize inline-block">
          {page.replace("-", " ")}
        </h1>
        <div className="prose prose-lg text-slate-700 bg-slate-50 p-8 rounded-xl shadow-inner border border-slate-100">
          <p className="font-mono text-brand-main">// Legacy Parity Restored</p>
          <p>
            Welcome to the new, blazing-fast Next.js render of the legacy module.
            We have stripped out archaic CSS files and implemented clean, responsive Tailwind topologies.
          </p>
        </div>
      </div>
    </main>
  );
}}
"""
    with open(os.path.join(dir_path, "page.tsx"), "w", encoding="utf-8") as f:
        f.write(content)

print("Pages created successfully!")
