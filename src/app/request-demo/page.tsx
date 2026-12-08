import { permanentRedirect } from "next/navigation";

export default function RequestDemoPage() {
  permanentRedirect("/employers/demo");
}
