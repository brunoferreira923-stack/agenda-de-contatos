import { useState } from 'react';
import {
  IonAlert,
  IonButton,
  IonButtons,
  IonContent,
  IonFab,
  IonFabButton,
  IonHeader,
  IonIcon,
  IonItem,
  IonLabel,
  IonList,
  IonMenuButton,
  IonPage,
  IonSearchbar,
  IonSegment,
  IonSegmentButton,
  IonTitle,
  IonToolbar,
  useIonViewWillEnter,
} from '@ionic/react';
import { add, createOutline, star, starOutline, trashOutline } from 'ionicons/icons';
import { getContacts, removeContact, toggleFavorite, type Contact } from '../data/contactStorage';
import './Contacts.css';

type Filter = 'all' | 'favorites';

function matchesSearch(contact: Contact, search: string): boolean {
  const term = search.trim().toLowerCase();
  if (term === '') {
    return true;
  }

  return contact.name.toLowerCase().includes(term)
    || contact.phone.toLowerCase().includes(term)
    || contact.email.toLowerCase().includes(term);
}

const Contacts: React.FC = () => {
  const [contacts, setContacts] = useState<Contact[]>(() => getContacts());
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<Filter>('all');
  const [deleteId, setDeleteId] = useState<string | null>(null);

  // A página fica em cache no Ionic: recarrega os dados toda vez que ela volta a aparecer
  useIonViewWillEnter(() => {
    setContacts(getContacts());
  });

  const visibleContacts = contacts
    .filter((contact) => (filter === 'favorites' ? contact.favorite : true))
    .filter((contact) => matchesSearch(contact, search))
    .sort((a, b) => {
      if (a.favorite !== b.favorite) {
        return a.favorite ? -1 : 1;
      }
      return a.name.localeCompare(b.name, 'pt-BR');
    });

  const handleToggleFavorite = (id: string) => {
    toggleFavorite(id);
    setContacts(getContacts());
  };

  const confirmRemoval = () => {
    if (deleteId === null) {
      return;
    }

    removeContact(deleteId);
    setContacts(getContacts());
    setDeleteId(null);
  };

  const emptyMessage = contacts.length === 0
    ? 'Nenhum contato cadastrado ainda. Toque no botão + para adicionar o primeiro.'
    : 'Nenhum contato encontrado.';

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonButtons slot="start">
            <IonMenuButton />
          </IonButtons>
          <IonTitle>Contatos</IonTitle>
        </IonToolbar>
        <IonToolbar>
          <IonSearchbar
            placeholder="Buscar por nome, telefone ou e-mail"
            value={search}
            onIonInput={(event) => setSearch(event.detail.value ?? '')}
          />
        </IonToolbar>
        <IonToolbar>
          <IonSegment
            value={filter}
            onIonChange={(event) => setFilter(event.detail.value === 'favorites' ? 'favorites' : 'all')}
          >
            <IonSegmentButton value="all">
              <IonLabel>Todos</IonLabel>
            </IonSegmentButton>
            <IonSegmentButton value="favorites">
              <IonLabel>Favoritos</IonLabel>
            </IonSegmentButton>
          </IonSegment>
        </IonToolbar>
      </IonHeader>

      <IonContent>
        {visibleContacts.length === 0 ? (
          <p className="contacts-empty">{emptyMessage}</p>
        ) : (
          <IonList>
            {visibleContacts.map((contact) => (
              <IonItem key={contact.id}>
                <IonLabel>
                  <h2>{contact.name}</h2>
                  <p>{contact.phone}</p>
                  {contact.email && <p>{contact.email}</p>}
                </IonLabel>
                <IonButton
                  fill="clear"
                  color="warning"
                  slot="end"
                  aria-label={contact.favorite ? 'Remover dos favoritos' : 'Adicionar aos favoritos'}
                  onClick={() => handleToggleFavorite(contact.id)}
                >
                  <IonIcon slot="icon-only" icon={contact.favorite ? star : starOutline} />
                </IonButton>
                <IonButton
                  fill="clear"
                  slot="end"
                  aria-label="Editar contato"
                  routerLink={`/contatos/${contact.id}/editar`}
                >
                  <IonIcon slot="icon-only" icon={createOutline} />
                </IonButton>
                <IonButton
                  fill="clear"
                  color="danger"
                  slot="end"
                  aria-label="Remover contato"
                  onClick={() => setDeleteId(contact.id)}
                >
                  <IonIcon slot="icon-only" icon={trashOutline} />
                </IonButton>
              </IonItem>
            ))}
          </IonList>
        )}

        <IonFab slot="fixed" vertical="bottom" horizontal="end">
          <IonFabButton color="success" routerLink="/contatos/novo" aria-label="Novo contato">
            <IonIcon icon={add} />
          </IonFabButton>
        </IonFab>

        <IonAlert
          isOpen={deleteId !== null}
          header="Remover contato"
          message="Deseja realmente remover este contato?"
          buttons={[
            { text: 'Cancelar', role: 'cancel' },
            { text: 'Remover', role: 'destructive', handler: confirmRemoval },
          ]}
          onDidDismiss={() => setDeleteId(null)}
        />
      </IonContent>
    </IonPage>
  );
};

export default Contacts;
