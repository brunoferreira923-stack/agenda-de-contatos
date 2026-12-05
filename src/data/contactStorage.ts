export interface Contact {
  id: string;
  name: string;
  phone: string;
  email: string;
  favorite: boolean;
}

export type ContactInput = Pick<Contact, 'name' | 'phone' | 'email'>;

const STORAGE_KEY = 'contacts';

function isContact(value: unknown): value is Contact {
  if (typeof value !== 'object' || value === null) {
    return false;
  }

  const contact = value as Record<string, unknown>;
  return typeof contact.id === 'string'
    && typeof contact.name === 'string'
    && typeof contact.phone === 'string'
    && typeof contact.email === 'string'
    && typeof contact.favorite === 'boolean';
}

function createId(): string {
  // crypto.randomUUID só existe em contexto seguro (https ou localhost)
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
}

function saveAll(contacts: Contact[]): void {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(contacts));
}

export function getContacts(): Contact[] {
  const stored = window.localStorage.getItem(STORAGE_KEY);
  if (stored === null) {
    return [];
  }

  try {
    const parsed: unknown = JSON.parse(stored);
    if (Array.isArray(parsed) && parsed.every(isContact)) {
      return parsed;
    }
  } catch {
    // JSON inválido: cai no retorno vazio abaixo
  }

  // Dados corrompidos: começa com a lista vazia
  return [];
}

export function getContact(id: string): Contact | undefined {
  return getContacts().find((contact) => contact.id === id);
}

export function addContact(input: ContactInput): Contact {
  const contact: Contact = { ...input, id: createId(), favorite: false };
  saveAll([...getContacts(), contact]);
  return contact;
}

export function updateContact(id: string, input: ContactInput): void {
  const contacts = getContacts();
  if (!contacts.some((contact) => contact.id === id)) {
    throw new Error('Contato não encontrado.');
  }

  saveAll(contacts.map((contact) => (contact.id === id ? { ...contact, ...input } : contact)));
}

export function toggleFavorite(id: string): void {
  const contacts = getContacts();
  if (!contacts.some((contact) => contact.id === id)) {
    throw new Error('Contato não encontrado.');
  }

  saveAll(contacts.map((contact) =>
    contact.id === id ? { ...contact, favorite: !contact.favorite } : contact
  ));
}

export function removeContact(id: string): void {
  saveAll(getContacts().filter((contact) => contact.id !== id));
}
