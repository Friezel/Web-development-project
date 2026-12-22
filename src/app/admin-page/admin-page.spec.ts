import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { ActivatedRoute, Router } from '@angular/router';
import { NgForm } from '@angular/forms';
import { AdminPage } from './admin-page';
import { AuthService } from '../auth/auth-service';
import { DatabaseService } from '../database-service';

describe('AdminPage', () => {
  let component: AdminPage;
  let fixture: ComponentFixture<AdminPage>;
  let routeParams: { name?: string };
  let updateTarieven: ReturnType<typeof vi.fn>;
  let navigate: ReturnType<typeof vi.fn>;
  let logout: ReturnType<typeof vi.fn>;

  const inputNames = [
    'aanvanghon',
    'aanvangtus',
    'aanvangtusverh',
    'aanvangrem',
    'aanvangremverh',
    'evalhon',
    'evaltus',
    'evaltusverh',
    'evalrem',
    'evalremverh',
    'behdertighon',
    'behdertigtus',
    'behdertigtusverh',
    'behdertigrem',
    'behdertigremverh',
    'behzestighon',
    'behzestigtus',
    'behzestigtusverh',
    'behzestigrem',
    'behzestigremverh',
    'indivhon',
    'indivtus',
    'indivtusverh',
    'indivrem',
    'indivremverh',
    'collecthon',
    'collecttus',
    'collecttusverh',
    'collectrem',
    'collectremverh',
  ];

  function getRoot(): HTMLElement {
    return fixture.nativeElement as HTMLElement;
  }

  function getInputs(): HTMLInputElement[] {
    return Array.from(getRoot().querySelectorAll<HTMLInputElement>('input[type="number"]'));
  }

  function getForm(): NgForm {
    return fixture.debugElement
      .query(By.directive(NgForm))
      .injector.get(NgForm);
  }

  function fillAllInputs(values: number[] = inputNames.map((_, index) => index + 1)): void {
    const inputs = getInputs();
    inputs.forEach((input, index) => {
      input.value = String(values[index]);
      input.dispatchEvent(new Event('input', { bubbles: true }));
    });
    fixture.detectChanges();
  }

  async function submitThroughTemplate(): Promise<void> {
    const formElement = getRoot().querySelector('form') as HTMLFormElement;
    formElement.dispatchEvent(
      new Event('submit', { bubbles: true, cancelable: true }),
    );
    await fixture.whenStable();
  }

  function createDeferred<T>() {
    let resolve!: (value: T | PromiseLike<T>) => void;
    let reject!: (reason?: unknown) => void;
    const promise = new Promise<T>((promiseResolve, promiseReject) => {
      resolve = promiseResolve;
      reject = promiseReject;
    });

    return { promise, resolve, reject };
  }

  beforeEach(async () => {
    vi.clearAllMocks();
    routeParams = { name: 'admin' };
    updateTarieven = vi.fn().mockResolvedValue(undefined);
    navigate = vi.fn().mockResolvedValue(true);
    logout = vi.fn();

    await TestBed.configureTestingModule({
      imports: [AdminPage],
      providers: [
        {
          provide: AuthService,
          useValue: { logout },
        },
        {
          provide: ActivatedRoute,
          useValue: {
            snapshot: {
              params: routeParams,
            },
          },
        },
        {
          provide: Router,
          useValue: { navigate },
        },
        {
          provide: DatabaseService,
          useValue: { updateTarieven },
        },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(AdminPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
    await fixture.whenStable();
  });

  afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
  });

  it('should create with the route user and unsaved state', () => {
    expect(component).toBeTruthy();
    expect(component.saved).toBe(false);
    expect(component.user()).toBe('admin');
  });

  it('should display the expected template controls and input names', () => {
    const root = getRoot();
    const inputs = getInputs();
    const buttons = Array.from(root.querySelectorAll<HTMLButtonElement>('button'));
    const submitButton = buttons.find(
      (button) => button.textContent?.trim() === 'Update prijzen',
    );
    const lazyButton = buttons.find(
      (button) => button.textContent?.trim() === 'Lazy loading demo button',
    );

    expect(root.querySelector('.logoutbutton')).toBeTruthy();
    expect(root.querySelector('form')).toBeTruthy();
    expect(inputs).toHaveLength(30);
    expect(inputs.map((input) => input.name)).toEqual(inputNames);
    expect(submitButton?.textContent?.trim()).toBe('Update prijzen');
    expect(lazyButton).toBeTruthy();
    expect(root.textContent).toContain('Admin Pagina van admin');
  });

  it('should submit every form value as six tariff updates', async () => {
    fillAllInputs();

    const form = getForm();
    expect(Object.keys(form.value)).toHaveLength(30);
    expect(form.value).toMatchObject({
      aanvanghon: 1,
      collectremverh: 30,
    });

    await submitThroughTemplate();

    const expectedCalls = (
      [
        ['Aanvangsbilan', 1],
        ['Evaluatiezitting', 6],
        ['Behandeling_in_de_praktijk_30', 11],
        ['Behandeling_in_de_praktijk_60', 16],
        ['Individuele_ouderbegeleiding', 21],
        ['Collectieve_ouderbegeleiding', 26],
      ] as const
    ).map(([id, start]) => [
      {
        Honorarium: start,
        Tussenkomst: start + 1,
        Tussenkomst_verhoogt: start + 2,
        Remgeld_patient: start + 3,
        Remgeld_patient_verhoogt: start + 4,
      },
      id,
    ]);

    expect(updateTarieven.mock.calls).toEqual(expectedCalls);
    expect(component.saved).toBe(true);
    expect(navigate).toHaveBeenCalledTimes(1);
    expect(navigate).toHaveBeenCalledWith(['/']);
  });

  it('should execute tariff updates sequentially', async () => {
    fillAllInputs();
    const form = getForm();
    const deferredUpdates = Array.from({ length: 6 }, () =>
      createDeferred<void>(),
    );

    deferredUpdates.forEach((deferred, index) => {
      updateTarieven.mockImplementationOnce(() => deferred.promise);
    });

    const submit = component.onSubmit(form);
    await Promise.resolve();
    expect(updateTarieven).toHaveBeenCalledTimes(1);

    for (let index = 0; index < deferredUpdates.length; index += 1) {
      deferredUpdates[index].resolve(undefined);
      await Promise.resolve();
      await Promise.resolve();
      expect(updateTarieven).toHaveBeenCalledTimes(
        Math.min(index + 2, deferredUpdates.length),
      );
    }

    await submit;
    expect(updateTarieven).toHaveBeenCalledTimes(6);
  });

  it('should logout without navigating directly', () => {
    const logoutButton = getRoot().querySelector<HTMLButtonElement>('.logoutbutton');
    logoutButton?.click();

    expect(logout).toHaveBeenCalledTimes(1);
    expect(navigate).not.toHaveBeenCalled();
  });

  it('should navigate to lazy loading without updating tariffs', () => {
    const lazyButton = Array.from(
      getRoot().querySelectorAll<HTMLButtonElement>('button'),
    ).find((button) => button.textContent?.trim() === 'Lazy loading demo button');

    lazyButton?.click();

    expect(navigate).toHaveBeenCalledTimes(1);
    expect(navigate).toHaveBeenCalledWith(['/admin/lazyloading']);
    expect(updateTarieven).not.toHaveBeenCalled();
  });

  it('should reject an invalid form immediately', async () => {
    const invalidForm = { invalid: true } as NgForm;

    await component.onSubmit(invalidForm);

    expect(updateTarieven).not.toHaveBeenCalled();
    expect(component.saved).toBe(false);
    expect(navigate).not.toHaveBeenCalled();
  });

  it('should treat a form with a missing field as invalid', async () => {
    fillAllInputs();
    const missingInput = getInputs()[0];
    missingInput.value = '';
    missingInput.dispatchEvent(new Event('input', { bubbles: true }));
    fixture.detectChanges();

    const form = getForm();
    expect(form.invalid).toBe(true);

    await component.onSubmit(form);
    expect(updateTarieven).not.toHaveBeenCalled();
    expect(navigate).not.toHaveBeenCalled();
    expect(component.saved).toBe(false);
  });

  it('should log a first database update failure and stop', async () => {
    fillAllInputs();
    const error = new Error('first update failed');
    const consoleError = vi.spyOn(console, 'error').mockImplementation(() => undefined);
    updateTarieven.mockRejectedValueOnce(error);

    await component.onSubmit(getForm());

    expect(updateTarieven).toHaveBeenCalledTimes(1);
    expect(consoleError).toHaveBeenCalledWith(
      'Fout bij opslaan van tarieven:',
      error,
    );
    expect(component.saved).toBe(false);
    expect(navigate).not.toHaveBeenCalled();
  });

  it('should log a later database update failure and stop', async () => {
    fillAllInputs();
    const error = new Error('fourth update failed');
    const consoleError = vi.spyOn(console, 'error').mockImplementation(() => undefined);
    updateTarieven
      .mockResolvedValueOnce(undefined)
      .mockResolvedValueOnce(undefined)
      .mockResolvedValueOnce(undefined)
      .mockRejectedValueOnce(error);

    await component.onSubmit(getForm());

    expect(updateTarieven).toHaveBeenCalledTimes(4);
    expect(consoleError).toHaveBeenCalledWith(
      'Fout bij opslaan van tarieven:',
      error,
    );
    expect(component.saved).toBe(false);
    expect(navigate).not.toHaveBeenCalled();
  });

  it('should log a synchronous database exception and stop', async () => {
    fillAllInputs();
    const error = new Error('synchronous failure');
    const consoleError = vi.spyOn(console, 'error').mockImplementation(() => undefined);
    updateTarieven.mockImplementationOnce(() => {
      throw error;
    });

    await component.onSubmit(getForm());

    expect(updateTarieven).toHaveBeenCalledTimes(1);
    expect(consoleError).toHaveBeenCalledWith(
      'Fout bij opslaan van tarieven:',
      error,
    );
    expect(component.saved).toBe(false);
    expect(navigate).not.toHaveBeenCalled();
  });

  it('should log a navigation failure after successful updates', async () => {
    fillAllInputs();
    const error = new Error('navigation failed');
    const consoleError = vi.spyOn(console, 'error').mockImplementation(() => undefined);
    navigate.mockRejectedValueOnce(error);

    await component.onSubmit(getForm());

    expect(updateTarieven).toHaveBeenCalledTimes(6);
    expect(navigate).toHaveBeenCalledTimes(1);
    expect(consoleError).toHaveBeenCalledWith(
      'Fout bij opslaan van tarieven:',
      error,
    );
    expect(component.saved).toBe(true);
  });

  it('should allow deactivation after a successful save', () => {
    const confirmMock = vi.fn();
    vi.stubGlobal('confirm', confirmMock);
    component.saved = true;

    expect(component.canDeactivate()).toBe(true);
    expect(confirmMock).not.toHaveBeenCalled();
  });

  it('should allow deactivation when the unsaved user confirms', () => {
    const confirmMock = vi.fn().mockReturnValue(true);
    vi.stubGlobal('confirm', confirmMock);
    component.saved = false;

    expect(component.canDeactivate()).toBe(true);
    expect(confirmMock).toHaveBeenCalledTimes(1);
    expect(confirmMock).toHaveBeenCalledWith(
      'Wil je de pagina verlaten zonder op te slaan?',
    );
  });

  it('should block deactivation when the unsaved user cancels', () => {
    const confirmMock = vi.fn().mockReturnValue(false);
    vi.stubGlobal('confirm', confirmMock);
    component.saved = false;

    expect(component.canDeactivate()).toBe(false);
    expect(confirmMock).toHaveBeenCalledTimes(1);
  });

  it('should use an empty user when the route name is missing', () => {
    routeParams.name = undefined;

    component.ngOnInit();

    expect(component.user()).toBe('');
  });

  it('should accept zero as a tariff value', () => {
    fillAllInputs(inputNames.map(() => 0));

    const form = getForm();
    expect(form.invalid).toBe(false);
    expect(getInputs().every((input) => input.validity.valid)).toBe(true);
  });

  it('should reject negative tariff values', () => {
    const input = getInputs()[0];
    input.value = '-1';
    input.dispatchEvent(new Event('input', { bubbles: true }));
    fixture.detectChanges();

    expect(input.min).toBe('0');
    expect(input.validity.valid).toBe(false);
  });

  it('should allow decimal tariff values', () => {
    const input = getInputs()[0];

    expect(input.step).toBe('any');
  });
});
