import { createClient } from "@supabase/supabase-js";
import ContactsClient from "./contacts-client";

export type Contact = {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  subject: string | null;
  message: string;
  created_at: string;
};

async function getInitialContacts(): Promise<Contact[]> {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!supabaseUrl || !supabaseAnonKey) return [];

  const supabase = createClient(supabaseUrl, supabaseAnonKey);
  const { data, error } = await supabase
    .from("contacts")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(10);

  if (error) return [];
  return (data as Contact[]) ?? [];
}

export default async function Home() {
  const initialContacts = await getInitialContacts();
  return (
    <ContactsClient initialContacts={initialContacts} />
  );
}
